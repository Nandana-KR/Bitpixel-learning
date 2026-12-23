import type { TaskDisplayProps } from "../type";
import { TaskItem } from "./TaskItem";

export function TaskDisplay({tasks,onDeleteTask,onToggleTask,onEditTask}:TaskDisplayProps){
  return(
    <ul>
    {
      tasks.map((task)=>(
        <TaskItem key={task.id} task={task} onDeleteTask={onDeleteTask} onToggleTask={onToggleTask} onEditTask={onEditTask}/>

      ))
    }
    </ul>
  )
}