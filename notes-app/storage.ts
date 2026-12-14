import type { Note } from "./notes.js";

export function saveNotes(notes: Note[]): void {
  localStorage.setItem("notes", JSON.stringify(notes));
}

export function loadNotes():Note[]{
  const saved=localStorage.getItem("notes")
  if(saved===null){
    return [];

  }
  return JSON.parse(saved);
  
}