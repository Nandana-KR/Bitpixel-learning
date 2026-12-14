export interface Note{
  id:number;
  content:string;
}
let nextId=1;
export function CreateNote(content:string):Note{
  const note={
    id:nextId,
    content,//content:content
  };
  nextId+=1;
  return note;
}


export function DeleteNote(item:Note[],id:number):Note[]{
  return item.filter((note)=>note.id!==id);
}

export function UpdateNote(notes:Note[],id:number,newContent: string):Note[]{
  return notes.map((note)=>{
    if (note.id===id){
      return{id:note.id,content:newContent};
    }
    return note;
  });
}

export function setNextNoteId(notes: Note[]): void {
  for (const note of notes) {
    if (note.id >= nextId) {
      nextId = note.id + 1;
    }
  }
}