// Screenshot a page in headless Chrome over CDP and report overflow and console errors.
// usage: node shoot.mjs <url> <out.png> [--width 1440] [--height 900] [--dark] [--reduce] [--nogl] [--full] [--wait 5000]
// Needs Node 22+ (global WebSocket) and Google Chrome.
//
// Why CDP and not `chrome --screenshot`: headless Chrome enforces a ~500px minimum window,
// so a 390px capture is silently laid out wider. Device-metrics emulation has no minimum.
// DPR 2 comes from --force-device-scale-factor, not emulation: emulated DPR does not reach
// ResizeObserver's devicePixelContentBoxSize, so WebGL canvases would render at 1x.
import { spawn as launch } from "node:child_process"
import { writeFileSync } from "node:fs"
import { setTimeout as sleep } from "node:timers/promises"

const [url, out, ...rest] = process.argv.slice(2)
if (!url || !out) {
  console.error("usage: node shoot.mjs <url> <out.png> [--width N] [--height N] [--dark] [--reduce] [--nogl] [--full] [--wait ms]")
  process.exit(1)
}
const opt = (flag, dflt) => (rest.includes(`--${flag}`) ? rest[rest.indexOf(`--${flag}`) + 1] : dflt)
const has = (name) => rest.includes(`--${name}`)
const width = Number(opt("width", 1440))
const height = Number(opt("height", 900))
const chromePath = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const port = 9300 + Math.floor(Math.random() * 500)
const gl = has("nogl")
  ? ["--disable-gpu", "--disable-webgl", "--disable-3d-apis"]
  : ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]
const chrome = launch(chromePath, ["--headless=new", "--hide-scrollbars", "--force-device-scale-factor=2", ...gl,
  `--remote-debugging-port=${port}`, `--user-data-dir=${process.env.TMPDIR || "/tmp"}/bento-shoot-${port}`, "about:blank"], { stdio: "ignore" })

let ws
try {
  let targets
  for (let tries = 0; tries < 50 && !targets; tries++) {
    try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json() } catch { await sleep(100) }
  }
  ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl)
  await new Promise((r) => ws.addEventListener("open", r, { once: true }))
  let id = 0
  const pending = new Map()
  const problems = []
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data)
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) }
    if (m.method === "Runtime.exceptionThrown") problems.push("exception: " + (m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text).split("\n")[0])
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") problems.push("console.error: " + m.params.args.map((a) => a.value ?? a.description ?? "").join(" ").split("\n")[0])
  })
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })

  await send("Runtime.enable")
  await send("Page.enable")
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 0, mobile: width < 768 })
  await send("Emulation.setEmulatedMedia", { features: [
    { name: "prefers-color-scheme", value: has("dark") ? "dark" : "light" },
    { name: "prefers-reduced-motion", value: has("reduce") ? "reduce" : "no-preference" },
  ] })
  await send("Page.navigate", { url })
  await sleep(Number(opt("wait", 5000)))

  const { result } = await send("Runtime.evaluate", { returnByValue: true, expression: `JSON.stringify({
    innerWidth, scrollWidth: document.documentElement.scrollWidth, scrollHeight: document.documentElement.scrollHeight,
    webgl2: !!document.createElement("canvas").getContext("webgl2"), canvases: document.querySelectorAll("canvas").length })` })
  const info = JSON.parse(result.result.value)
  console.log(JSON.stringify(info))
  console.log(info.scrollWidth > info.innerWidth ? `OVERFLOW: page is ${info.scrollWidth}px wide in a ${info.innerWidth}px viewport` : "no horizontal overflow")
  console.log(problems.length ? problems.join("\n") : "no console errors")

  const clip = has("full") ? { x: 0, y: 0, width, height: info.scrollHeight, scale: 1 } : undefined
  const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: has("full"), ...(clip && { clip }) })
  writeFileSync(out, Buffer.from(shot.result.data, "base64"))
  console.log("wrote", out)
} finally {
  ws?.close()
  chrome.kill()
}
