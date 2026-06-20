export function createEditView(mount) {

const wrap = document.createElement("div");
wrap.className = "editor-page";

/* ==========================
TOP BAR
========================== */

const toolbar =
document.createElement("div");

toolbar.className =
"editor-toolbar";

const btnMenu =
document.createElement("button");

btnMenu.className =
"editor-btn";

btnMenu.textContent = "☰";

const fileName =
document.createElement("div");

fileName.className =
"editor-file-name";

fileName.textContent =
"No File";

const btnSave =
document.createElement("button");

btnSave.className =
"editor-btn save-btn";

btnSave.textContent =
"💾";

btnSave.disabled = true;

const btnCopy =
document.createElement("button");

btnCopy.className =
"editor-btn";

btnCopy.textContent =
"📋";

const btnTheme =
document.createElement("button");

btnTheme.className =
"editor-btn";

btnTheme.textContent =
"🌙";

const btnOptions =
document.createElement("button");

btnOptions.className =
"editor-btn";

btnOptions.textContent =
"⋮";

toolbar.append(
btnMenu,
fileName,
btnSave,
btnCopy,
btnTheme,
btnOptions
);

/* ==========================
OPTIONS MENU
========================== */

const optionsMenu =
document.createElement("div");

optionsMenu.className =
"editor-options";

optionsMenu.style.display =
"none";

const showNumbersRow =
document.createElement("label");

showNumbersRow.className =
"editor-option";

const showNumbers =
document.createElement("input");

showNumbers.type =
"checkbox";

const showNumbersText =
document.createElement("span");

showNumbersText.textContent =
"Show Number";

showNumbersRow.append(
showNumbers,
showNumbersText
);

const showFileRow =
document.createElement("label");

showFileRow.className =
"editor-option";

const showFile =
document.createElement("input");

showFile.type =
"checkbox";

showFile.checked = true;

const showFileText =
document.createElement("span");

showFileText.textContent =
"Show Folder/File";

showFileRow.append(
showFile,
showFileText
);

optionsMenu.append(
showNumbersRow,
showFileRow
);

/* ==========================
SEARCH BAR
========================== */

const searchBar =
document.createElement("div");

searchBar.className =
"editor-search-bar";

const searchInput =
document.createElement("input");

searchInput.className =
"editor-search-input";

searchInput.placeholder =
"Search code...";

const btnSearch =
document.createElement("button");

btnSearch.className =
"editor-btn";

btnSearch.textContent =
"🔍";

searchBar.append(
searchInput,
btnSearch
);

/* ==========================
CODE AREA
========================== */

const codeWrap =
document.createElement("div");

codeWrap.className =
"editor-code-wrap";

const editorContainer =
document.createElement("div");

editorContainer.className =
"editor-container";

codeWrap.appendChild(
editorContainer
);

/* ==========================
APPEND
========================== */

wrap.append(
toolbar,
optionsMenu,
searchBar,
codeWrap
);

mount.appendChild(wrap);

return {

wrap,

fileName,

editorContainer,

btnMenu,

btnSave,

btnCopy,

btnTheme,

btnOptions,

optionsMenu,

showNumbers,

showFile,

searchInput,

btnSearch

};

}