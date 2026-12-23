import { useState } from "react";
import type { TaskItemProps } from "../type";

export function TaskItem({task,onDeleteTask,onToggleTask,onEditTask}:TaskItemProps){
  const[newTitle,setNewTitle ]=useState(task.title)
  const[isEditing,setIsEditing]=useState(false)
  function handleDelete(){
    onDeleteTask(task.id)
  }
  function handleToggle(){
    onToggleTask(task.id)
  }
  function handleEdit(){
    setIsEditing(true)
  }
  function handleSave(){
    if(newTitle.trim()===""){
      return
    }
    onEditTask(task.id,newTitle)
    setIsEditing(false)
  } 
  return (
  <li>
    <input
      type="checkbox"
      checked={task.completed}
      onChange={handleToggle}
    />

    {isEditing ? (
      <>
        <input
          type="text"
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
        />
        <button onClick={handleSave} className="btn-save">Save</button>
      </>
    ) : (
      <>
        <span className="task-title">{task.title}</span>
        <button onClick={handleEdit} className="btn-edit">Edit</button>
      </>
    )}

    <button onClick={handleDelete} className="btn-delete">Delete</button>

    <span className={`task-status ${task.completed ? "completed" : "pending"}`}>
      {task.completed ? "Completed" : "Pending"}
    </span>
</li>
)
}