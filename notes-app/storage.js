export function saveNotes(notes) {
    localStorage.setItem("notes", JSON.stringify(notes));
}
export function loadNotes() {
    const saved = localStorage.getItem("notes");
    if (saved === null) {
        return [];
    }
    return JSON.parse(saved);
}
//# sourceMappingURL=storage.js.map