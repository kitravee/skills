// Lists the visible Thai text whose line is too short for Thai marks. Paste
// into the page's console, or evaluate it with browser tooling, then:
//   thaiLines({ min: 1.5 })               // the line-height from the Thai table
//   thaiLines({ lines: { 15: 24, 13: 20 } }) // a project's own px lines by size
// Text shown on focus, such as a skip link, counts too. An empty list passes.
// Each entry names the text, its size and line, and the element's classes, so
// the fix can start from the class.
function thaiLines({ min = 1.5, lines, root = document.body } = {}) {
  const misses = []
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const text = walk.currentNode.data.trim()
    const el = walk.currentNode.parentElement
    if (!/\p{Script=Thai}/u.test(text)) continue
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue
    const box = el.getBoundingClientRect()
    if (box.width <= 1 || box.height <= 1) continue // a collapsed box, such as sr-only text with no padding
    const range = document.createRange()
    range.selectNodeContents(walk.currentNode)
    if (![...range.getClientRects()].some((r) => r.width > 1)) continue
    const style = getComputedStyle(el)
    const size = parseFloat(style.fontSize)
    const line = parseFloat(style.lineHeight) // "normal" reads as NaN and fails
    const want = lines ? lines[size] : size * min // a size off the project's scale fails
    const tracking = parseFloat(style.letterSpacing) || 0
    if (line >= want - 0.1 && !tracking) continue
    misses.push({
      text: text.slice(0, 40),
      size,
      line: style.lineHeight,
      want,
      tracking,
      lang: el.closest("[lang]")?.lang,
      classes: (el.getAttribute("class") ?? "").slice(0, 100),
    })
  }
  return misses
}
