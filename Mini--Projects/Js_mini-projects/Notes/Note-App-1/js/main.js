import { dom } from "./DOM.js";
import { getDomElement } from "./utils.js";

let allNotes = JSON.parse(localStorage?.getItem("notes")) || [];

document.addEventListener("DOMContentLoaded", initApp);

function initApp() {
  updateUI();
  loadEventListeners();
}

// ==================== CRUD Functions ================= //
function addNewNote() {
  const newNote = {
    id: Date.now(),
    text: "",
    editFlag: true,
  };

  allNotes.unshift(newNote);

  updateUI();
  updateLs();

  const firstNoteObj = allNotes[0];
  const firstNoteTextarea = document.querySelector(`[data-id = '${firstNoteObj.id}'] textarea`);
  firstNoteTextarea.focus();
}

function deleteNote(id) {
  allNotes = allNotes.filter((note) => note.id !== id);

  updateUI();
  updateLs();
}

function saveNote(id, text) {
  const currentNote = allNotes.find((note) => note.id === id);
  currentNote.editFlag = false;
  currentNote.text = text.trim();

  updateUI();
  updateLs();
}

function editNote(id) {
  const currentNote = allNotes.find((note) => note.id === id);
  currentNote.editFlag = true;

  updateUI();
  updateLs();

  const selectedNoteTextarea = document.querySelector(`[data-id = '${id}'] textarea`);
  selectedNoteTextarea.focus();

  // Set the cursor at the end of the text in the textarea
  const textLength = selectedNoteTextarea.value.length;
  selectedNoteTextarea.setSelectionRange(textLength, textLength);
}

// ==================== Display Functions ================= //
function updateUI() {
  const newHtml = allNotes
    .map((note) => {
      return `
      <div class="note" data-id="${note.id}">
      <div class="note__actions">
        <i class="fas fa-trash"></i>
        <i class="fa-solid fa-pen-to-square"></i>
      </div>
      <textarea class="note__text" ${note.editFlag ? "" : "disabled"}>${note.text}</textarea>
      ${note.editFlag ? '<div class="note__btn-wrapper"><button class="btn note__btn">Save</button></div>' : ""}
      </div>
    `;
    })
    .join("");

  const noteAddHtml = `
    <div class="note note--add">
      <i class="fas fa-plus"></i>
    </div>
  `;

  dom.notes.innerHTML = newHtml + noteAddHtml;
}

// ==================== Listeners ================= //
function loadEventListeners() {
  document.addEventListener("click", (evt) => {
    const noteAddDom = evt.target.closest(".note--add");
    if (noteAddDom) {
      addNewNote();
    }
  });

  dom.notes.addEventListener("click", (evt) => {
    const trashIcon = evt.target.closest(".fa-trash");
    const editIcon = evt.target.closest(".fa-pen-to-square");
    const saveBtn = evt.target.closest(".note__btn");

    if (trashIcon) {
      handleDeleteNote(trashIcon);
    }

    if (editIcon) {
      handleEditNote(editIcon);
    }

    if (saveBtn) {
      handleSaveNote(saveBtn);
    }
  });
}

function handleDeleteNote(el) {
  const parentNote = el.closest(".note");
  const parentNoteId = parseInt(parentNote.dataset.id);

  deleteNote(parentNoteId);
}

function handleSaveNote(el) {
  const parentNote = el.closest(".note");
  const parentNoteId = parseInt(parentNote.dataset.id);
  const parentNoteTextArea = getDomElement("textarea", false, parentNote);

  const text = parentNoteTextArea.value;

  saveNote(parentNoteId, text);
}

function handleEditNote(el) {
  const parentNote = el.closest(".note");
  const parentNoteId = parseInt(parentNote.dataset.id);
  const parentNoteTextArea = getDomElement("textarea", false, parentNote);

  editNote(parentNoteId, parentNoteTextArea);
}

// ==================== Local Storage ================= //
function updateLs() {
  localStorage.setItem("notes", JSON.stringify(allNotes));
}
