import { createStore } from "./store.js"
import { createRouter } from "./router.js"
import { mountHome } from "./views/home.js"
import { mountSingle } from "./views/single.js"
import { mountMulti } from "./views/multi.js"
import { mountAll } from "./views/all.js"
import { mountEdit } from "./views/edit.js"

const store = createStore({
  mode: null,
  projectName: "",
  root: null,
  structureText: "",
  filesByPath: new Map(),
  filePaths: [],
  selection: new Set(),
  activePath: null,
  editPath: null,
  viewerOptions: {
    showLineNumbers: false,
    showFileName: true,
  },
  busy: false,
  rev: 0,
})

const main = document.getElementById("appMain")

const menuBtn = document.getElementById("menuBtn")
const drawer = document.getElementById("drawer")
const drawerOverlay = document.getElementById("drawerOverlay")

const viewTitle = document.getElementById("viewTitle")
const modeChip = document.getElementById("modeChip")
const projectName = document.getElementById("projectName")

const navButtons = Array.from(
  document.querySelectorAll(".drawer-link")
)

const titles = {
  home: "Home",
  single: "Single Script",
  edit: "Edit Script",
  multi: "Multi File",
  all: "All Files",
}

let cleanup = null
let currentView = "home"

const savedView =
  localStorage.getItem(
    "lastView"
  );

if (savedView) {
  currentView =
    savedView;
}

function mountView(view) {
  cleanup?.()
  cleanup = null

  main.innerHTML = ""

  switch (view) {
    case "home":
      cleanup = mountHome(main, store)
      break

    case "single":
      cleanup = mountSingle(main, store)
      break
      
      case "edit":
  cleanup = mountEdit(main, store)
  break

    case "multi":
      cleanup = mountMulti(main, store)
      break

    case "all":
      cleanup = mountAll(main, store)
      break

    default:
      cleanup = mountHome(main, store)
  }
}

function setHeader(state) {
  if (!state.mode) {
    modeChip.textContent = "No Project"
    projectName.textContent = ""
    return
  }

  if (state.mode === "zip") {
    modeChip.textContent = "ZIP Mode"
  } else {
    modeChip.textContent = "Folder Mode"
  }

  projectName.textContent =
    state.projectName || ""
}

store.subscribe((state) => {
  setHeader(state)
})

setHeader(store.getState())

function setView(view) {
  currentView = view
  
  localStorage.setItem(
  "lastView",
  view
);

  viewTitle.textContent =
    titles[view] || "Home"

  navButtons.forEach((btn) => {
    btn.classList.toggle(
      "active",
      btn.dataset.nav === view
    )
  })

  mountView(view)
}

const router = createRouter({
  getView: () => currentView,
  setView,
})

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const view = btn.dataset.nav

    if (!view) return

    drawer?.classList.remove("is-open")
    drawerOverlay?.classList.remove("is-open")

    if (view === currentView) return

    router.navigate(view, "push")
  })
})

menuBtn?.addEventListener("click", () => {
  drawer?.classList.add("is-open")
  drawerOverlay?.classList.add("is-open")
})

drawerOverlay?.addEventListener("click", () => {
  drawer?.classList.remove("is-open")
  drawerOverlay?.classList.remove("is-open")
})

if (window.Prism?.plugins?.autoloader) {
  window.Prism.plugins.autoloader.languages_path =
    "https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/"
}