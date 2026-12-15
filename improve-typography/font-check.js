// Measures a loaded font. Paste into the page's console, or evaluate it with
// browser tooling, then: await fontCheck("Prompt", { text: "฿ ก้ำ é" })
async function fontCheck(family, { weight = 400, text = "" } = {}) {
  const sample = "xHIl1O0 0123456789 ฿ ก้ำ กี๊ กึ้ ฎุ ฎู" + text
  await document.fonts.load(`${weight} 100px "${family}"`, sample)
  const canvas = Object.assign(document.createElement("canvas"), { width: 300, height: 300 })
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  const box = (s) => {
    ctx.font = `${weight} 100px "${family}"`
    return ctx.measureText(s)
  }
  const pixels = (stack, s) => {
    ctx.clearRect(0, 0, 300, 300)
    ctx.font = `${weight} 100px ${stack}`
    ctx.fillText(s, 80, 180)
    return ctx.getImageData(0, 0, 300, 300).data.join()
  }
  // A character the font lacks looks the same with the font and without it.
  // The system's own fallback font, such as Thonburi, always shows as missing.
  const missing = [...new Set(sample.replace(/[\s\p{M}]/gu, ""))].filter((c) =>
    ["serif", "monospace"].some(
      (backup) => pixels(`"${family}", ${backup}`, c) === pixels(backup, c)
    )
  )
  const digitWidth = (d) => {
    const span = document.body.appendChild(document.createElement("span"))
    span.style.cssText = `position:absolute;white-space:nowrap;font:${weight} 100px "${family}";font-variant-numeric:tabular-nums`
    span.textContent = d.repeat(10)
    const { width } = span.getBoundingClientRect()
    span.remove()
    return Math.round(width)
  }
  const up = Math.max(...["ก้ำ", "กี๊", "กึ้"].map((s) => box(s).actualBoundingBoxAscent))
  const down = Math.max(...["ฎุ", "ฎู"].map((s) => box(s).actualBoundingBoxDescent))
  return {
    missing,
    equalDigits: new Set([..."0123456789"].map(digitWidth)).size === 1,
    xHeight: +(box("x").actualBoundingBoxAscent / 100).toFixed(2),
    thaiLineHeight: missing.includes("ก") ? null : +((up + down) / 100).toFixed(2),
  }
}
