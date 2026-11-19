import type { StreamActivity } from "./text-stream.ts"

/** What the model is doing, and what the text holds and is steered by; `buffer` counts the generated words waiting past the knob. */
export type Status = StreamActivity & { words: number; buffer: number; boxes: number; steering: number; pinned: number }

/**
 * Writes `status` into `element` as three zones: what the model is doing, what the text holds, and what steers it.
 * Whether the model is streaming is marked on `element`, for the readings to show it. Model and text fields are labelled by a glyph that spells out its name on hover; a field not measured yet reads as a dash.
 */
export function showStatus(element: HTMLElement, { isGenerating, firstChunkMs, wordsPerSecond, words, buffer, boxes, steering, pinned }: Status) {
  element.toggleAttribute("data-streaming", isGenerating)
  element.replaceChildren(
    zone(
      field("rate", glyph("»", "生成速度"), wordsPerSecond === undefined ? undefined : `${Math.round(wordsPerSecond)}`, "词/秒"),
      field("latency", glyph("▼", "首段响应耗时"), firstChunkMs === undefined ? undefined : `${Math.round(firstChunkMs)}`, "毫秒"),
    ),
    zone(field("words", glyph("¶", "已显示的词数，+ 表示已生成但尚未显示的词数"), `${words}`, `+${buffer}`)),
    zone(field("boxes", "关注框", `${boxes}`), field("steering", "调节", `${steering}`), field("pinned", "固定", `${pinned}`)),
  )
}

function zone(...fields: HTMLElement[]) {
  const span = document.createElement("span")
  span.className = "zone"
  span.append(...fields)
  return span
}

function field(name: string, label: string | Node, value?: string, suffix?: string) {
  const span = document.createElement("span")
  span.dataset.field = name
  const reading = Object.assign(document.createElement("b"), { textContent: value ?? "—" })
  if (value !== undefined && suffix) reading.append(Object.assign(document.createElement("small"), { textContent: suffix }))
  span.append(label, reading)
  return span
}

function glyph(symbol: string, name: string) {
  return Object.assign(document.createElement("abbr"), { textContent: symbol, title: name })
}
