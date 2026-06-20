import { createEditView } from "../components/editView.js";
import { readFileText, saveFileText } from "../projectOps.js";
import { copyToClipboard } from "../utils/clipboard.js";
import { toast } from "../utils/toast.js";
import { sectionText } from "../utils/export.js";

import {
  saveRecovery
} from "../storage/recovery.js";

export function mountEdit(container, store) {

const root =
document.createElement("div");

root.className =
"edit-page";

const ui =
createEditView(root);

container.appendChild(root);

const {
fileName,
editorContainer,
btnSave,
btnCopy,
btnTheme,
btnOptions,
optionsMenu,
showNumbers,
showFile,
searchInput,
btnSearch
} = ui;

let editor = null;
let currentPath = null;
let originalText = "";
let darkMode = true;

editor = CodeMirror(
  editorContainer,
  {
    value: "",
    mode: "htmlmixed",
    theme: "material-darker",
    viewportMargin: Infinity,
    lineNumbers: true,
    lineWrapping: true,
    autoCloseBrackets: true,
    matchBrackets: true,
    styleActiveLine: true
  }
);


async function loadFile() {

const st =
  store.getState();

currentPath =
  st.editPath;

if (!currentPath) {

  editor.setValue("No file selected.");

  return;
}

fileName.textContent =
  currentPath;
  
  saveRecovery({

  currentView:
    "edit",

  mode:
    st.mode,

  projectName:
    st.projectName,

  structureText:
    st.structureText,

  filePaths:
    st.filePaths,

  activePath:
    currentPath,

  editPath:
    currentPath

});

const result =
  await readFileText(
    store,
    currentPath
  );

if (!result.ok) {

  editor.setValue("Unable to load file.");

  return;
}

 originalText =
  result.text;

editor.setValue(result.text);

btnSave.classList.remove(
  "active"
);

btnSave.disabled = true;

}


editor.on(
  "change",
  () => {

    const changed =
      editor.getValue() !==
      originalText;

    btnSave.disabled =
      !changed;

    btnSave.classList.toggle(
      "active",
      changed
    );

  }
);

btnSave.addEventListener(
"click",
async () => {

  if (
    btnSave.disabled
  ) return;

  try {

    const result =
      await saveFileText(
  store,
  currentPath,
  editor.getValue()
);

    if (!result.ok) {

      toast(
        "Save Failed",
        "Could not save file."
      );

      return;
    }

    originalText =
  editor.getValue();
  
  const st =
  store.getState();

saveRecovery({

  currentView:
    "edit",

  mode:
    st.mode,

  projectName:
    st.projectName,

  structureText:
    st.structureText,

  filePaths:
    st.filePaths,

  activePath:
    currentPath,

  editPath:
    currentPath

});

    btnSave.disabled =
      true;

    btnSave.classList.remove(
      "active"
    );

    toast(
      "Saved",
      "File updated successfully."
    );

} catch (err) {

  console.error(
    "SAVE ERROR:",
    err
  );

  toast(
    "Save Failed",
    err?.message ||
    "Write permission denied."
  );

}

}

);

btnCopy.addEventListener(
"click",
async () => {

  let text =
  editor.getValue();

  const opts = {

    showLineNumbers:
      showNumbers.checked,

    showFileName:
      showFile.checked

  };

  if (
    showNumbers.checked ||
    showFile.checked
  ) {

    text =
      sectionText(
        currentPath,
        text,
        opts
      );

  }

  try {

    await copyToClipboard(
      text
    );

    toast(
      "Copied",
      "Editor content copied."
    );

  } catch {

    toast(
      "Copy Failed",
      "Clipboard denied."
    );

  }

}

);

btnTheme.addEventListener(
"click",
() => {

  darkMode =
    !darkMode;

  root.classList.toggle(
    "light",
    !darkMode
  );

  btnTheme.textContent =
    darkMode
      ? "🌙"
      : "☀️";

}

);

btnOptions.addEventListener(
"click",
() => {

  optionsMenu.style.display =
    optionsMenu.style.display ===
    "block"
      ? "none"
      : "block";

}
);

btnSearch.addEventListener(
"click",
() => {

  const term =
    searchInput.value.trim();

  if (!term) return;

  const index =
  editor.getValue().indexOf(term);

  if (index === -1) {

    toast(
      "Search",
      "Text not found."
    );

    searchInput.value = "";

    return;
  }

  editor.focus();

  toast(
  "Search",
  "Found at position: " + index
);

  searchInput.value = "";

}
);

loadFile();

return () => {

root.remove();

};

}