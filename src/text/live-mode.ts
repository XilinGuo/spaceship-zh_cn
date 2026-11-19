import { KEY_STORAGE as CEREBRAS_KEY_STORAGE } from "../llm/cerebras.ts"
import { KEY_STORAGE as GEMINI_KEY_STORAGE } from "../llm/decisions.ts"

const KEY_FIELDS = [
  { name: "cerebras", service: "Cerebras", storageKey: CEREBRAS_KEY_STORAGE },
  { name: "gemini", service: "Gemini", storageKey: GEMINI_KEY_STORAGE },
]

/**
 * Sim plays simulated sources; flight calls the models. The sources are chosen when the page loads, so switching reloads it in the other mode.
 * Launching always asks for both API keys first, prefilled with the ones kept from last time; the dialog's submit button returns "live".
 */
export function bindModeToggle(toggle: HTMLButtonElement, dialog: HTMLDialogElement, isLive: boolean) {
  const form = dialog.querySelector("form")!
  const inputOf = (name: string) => form.elements.namedItem(name) as HTMLInputElement
  toggle.setAttribute("aria-pressed", `${isLive}`)
  toggle.querySelector("b")!.textContent = isLive ? "实时" : "模拟"

  for (const { name, service } of KEY_FIELDS) {
    const input = inputOf(name)
    input.addEventListener("invalid", () => {
      if (input.validity.valueMissing) input.setCustomValidity(`请输入 ${service} API 密钥。`)
    })
    input.addEventListener("input", () => input.setCustomValidity(""))
  }

  toggle.addEventListener("click", () => {
    if (isLive) return reloadAs(false)
    for (const { name, storageKey } of KEY_FIELDS) {
      const input = inputOf(name)
      input.value = localStorage.getItem(storageKey) ?? ""
      input.setCustomValidity("")
    }
    dialog.showModal()
  })
  dialog.addEventListener("close", () => {
    const choice = dialog.returnValue
    dialog.returnValue = ""
    if (choice !== "live") return
    for (const { name, storageKey } of KEY_FIELDS) localStorage.setItem(storageKey, inputOf(name).value.trim())
    reloadAs(true)
  })
}

function reloadAs(isLive: boolean) {
  const url = new URL(location.href)
  if (isLive) url.searchParams.set("live", "true")
  else url.searchParams.delete("live")
  location.assign(url)
}
