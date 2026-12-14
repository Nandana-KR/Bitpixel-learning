let nextId = 1;
export function CreateNote(content) {
    const note = {
        id: nextId,
        content, //content:content
    };
    nextId += 1;
    return note;
}
export function DeleteNote(item, id) {
    return item.filter((note) => note.id !== id);
}
export function UpdateNote(notes, id, newContent) {
    return notes.map((note) => {
        if (note.id === id) {
            return { id: note.id, content: newContent };
        }
        return note;
    });
}
export function setNextNoteId(notes) {
    for (const note of notes) {
        if (note.id >= nextId) {
            nextId = note.id + 1;
        }
    }
}
//# sourceMappingURL=notes.js.map