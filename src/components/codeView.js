import { escapeHtml } from "../utils/text.js"

function guessPrismLang(path) {
  const ext = (path.split(".").pop() || "").toLowerCase()
  const map = {
    js: "javascript",
    mjs: "javascript",
    cjs: "javascript",
    ts: "typescript",
    tsx: "tsx",
    jsx: "jsx",
    json: "json",
    md: "markdown",
    html: "markup",
    htm: "markup",
    css: "css",
    scss: "scss",
    yml: "yaml",
    yaml: "yaml",
    xml: "xml",
    py: "python",
    go: "go",
    java: "java",
    rs: "rust",
    sh: "bash",
    txt: "text",
  }
  return map[ext] || "text"
}

function lineNumberGrid(text) {
  const lines = text.replaceAll("\r\n", "\n").split("\n")
  const nums = lines.map((_, i) => String(i + 1)).join("\n")
  return { nums, lines: lines.join("\n") }
}

export function createCodeView(mount) {
  const wrap = document.createElement("div")
  wrap.className = "code-wrap"

  const head = document.createElement("div")
  head.className = "code-head"
  const pathEl = document.createElement("div")
  pathEl.className = "code-path"
  head.appendChild(pathEl)
  
  const tools = document.createElement("div")
  tools.className = "code-tools"
  head.appendChild(tools)
  
  const btnSave = document.createElement("button")
  btnSave.className = "code-tool-btn save-btn"
  btnSave.textContent = "Save"

  const btnCopy = document.createElement("button")
  btnCopy.className = "code-tool-btn copy-btn"
  btnCopy.textContent = "Copy"
  
  const btnEdit = document.createElement("button")
btnEdit.className = "code-tool-btn edit-btn"
btnEdit.textContent = "Edit"

  const btnMenu = document.createElement("button")
  btnMenu.className = "code-tool-btn menu-btn"
  btnMenu.textContent = "⋮"

  tools.appendChild(btnSave)
  tools.appendChild(btnEdit)
  tools.appendChild(btnCopy)
  tools.appendChild(btnMenu)
  
  const menu = document.createElement("div")
  menu.className = "code-menu"
  menu.style.display = "none"

  const menuLine = document.createElement("div")
  menuLine.className = "code-menu-item"
  menuLine.textContent = "Show Line Numbers"

  const menuFile = document.createElement("div")
  menuFile.className = "code-menu-item active"
  menuFile.textContent = "Show File Name"

  menu.appendChild(menuLine)
  menu.appendChild(menuFile)

  head.appendChild(menu)
  
  btnMenu.addEventListener("click", () => {
  menu.style.display =
    menu.style.display === "none"
      ? "block"
      : "none"
  })

  const body = document.createElement("div")
  body.className = "code-body"

  wrap.appendChild(head)
  wrap.appendChild(body)
  mount.appendChild(wrap)

  let current = { path: "", text: "", editable: false, showFileName: true, showLineNumbers: false }
  let textarea = null

  function render() {
    body.innerHTML = ""
    pathEl.textContent = current.showFileName ? current.path : ""

    if (current.editable) {
      textarea = document.createElement("textarea")
      textarea.className = "code-edit"
      textarea.value = current.text
      textarea.spellcheck = false
      body.appendChild(textarea)
      return
    }

    textarea = null
    if (current.showLineNumbers) {

    const pre = document.createElement("pre")
    pre.className = "code-pre line-numbers"

    const code = document.createElement("code")
    code.className =
    "line-numbers language-" +
    guessPrismLang(current.path)

    code.innerHTML =
    escapeHtml(current.text)

    pre.appendChild(code)
    body.appendChild(pre)

    const prism = window.Prism

    if (prism?.highlightElement) {
    try {
      prism.highlightElement(code)
    } catch {}
    }

    return
  }

    const pre = document.createElement("pre")
    pre.className = "code-pre"
    const code = document.createElement("code")
    code.className = "language-" + guessPrismLang(current.path)
    code.innerHTML = escapeHtml(current.text)
    pre.appendChild(code)
    body.appendChild(pre)

    const prism = window.Prism
    if (prism?.highlightElement) {
      try {
        prism.highlightElement(code)
      } catch {
        code.textContent = current.text
      }
    }
  }

  function setState(next) {
    current = { ...current, ...next }
    render()
  }

  function getText() {
    if (!current.editable) return current.text
    return textarea ? textarea.value : current.text
  }

return {
  setState,
  getText,
  btnSave,
  btnEdit,
  btnCopy,
  btnMenu,
  menuLine,
  menuFile
}
}

