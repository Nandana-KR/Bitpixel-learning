import { CreateNote, DeleteNote, UpdateNote, setNextNoteId } from "./notes.js";
import { saveNotes, loadNotes } from "./storage.js";
let storeResult = loadNotes();
setNextNoteId(storeResult);
const content = document.getElementById("inputbox");
const notesList = document.getElementById("notesList");
const addBtn = document.getElementById("addBtn");
let editingId = null;
let editingText = null;
function displayNote(note) {
    if (!notesList) {
        return;
    }
    const addNotes = document.createElement("li");
    addNotes.classList.add("classList");
    const noteText = document.createElement("span");
    noteText.textContent = note.content;
    addNotes.appendChild(noteText);
    notesList.appendChild(addNotes);
    const deletebtn = document.createElement("button");
    deletebtn.textContent = "Delete";
    addNotes.appendChild(deletebtn);
    deletebtn.addEventListener("click", () => {
        storeResult = DeleteNote(storeResult, note.id);
        addNotes.remove();
        saveNotes(storeResult);
    });
    const editbtn = document.createElement("button");
    editbtn.textContent = "Edit";
    addNotes.appendChild(editbtn);
    editbtn.addEventListener("click", () => {
        if (!(content instanceof HTMLTextAreaElement)) {
            return;
        }
        if (addBtn) {
            addBtn.textContent = "Save";
        }
        editingText = noteText;
        content.value = noteText.textContent ?? "";
        editingId = note.id;
    });
}
storeResult.forEach(displayNote);
document.getElementById("addBtn")?.addEventListener("click", () => {
    if (!(content instanceof HTMLTextAreaElement)) {
        return;
    }
    if (content.value.trim() === "") {
        return;
    }
    if (editingId !== null) {
        storeResult = UpdateNote(storeResult, editingId, content.value);
        saveNotes(storeResult);
        if (editingText) {
            editingText.textContent = content.value;
        }
        editingId = null;
        editingText = null;
        content.value = "";
        if (addBtn) {
            addBtn.textContent = "Add notes";
        }
        return;
    }
    const note = CreateNote(content.value);
    storeResult.push(note);
    saveNotes(storeResult);
    displayNote(note);
    content.value = "";
});
//# sourceMappingURL=app.js.map