export interface Task{
  id:number;
  title:string;
  completed:boolean;
}

export interface TaskFormProps{
  onAddTask:(title:string)=>void
}

export interface TaskDisplayProps{
  tasks:Task[]
  onDeleteTask:(id:number)=>void
  onToggleTask:(id:number)=>void
  onEditTask:(id:number,newTitle:string)=>void

}
export interface TaskItemProps{
  task:Task
  onDeleteTask:(id:number)=>void
  onToggleTask:(id:number)=>void
  onEditTask:(id:number,newTitle:string)=>void

}