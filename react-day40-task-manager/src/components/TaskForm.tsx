import { useState } from "react"
import type { TaskFormProps } from "../type"

export function TaskForm({onAddTask}:TaskFormProps){
  const [title,setTitle]=useState("")
  const[errortitle,setErrorTitle]=useState("")
  function handleSubmit(event:React.FormEvent<HTMLFormElement>){
      event.preventDefault()
      setErrorTitle("")
      if(title.trim()===""){
        setErrorTitle("Please enter task") 
        return
      }
      onAddTask(title)
      setTitle("")
  }
  return(
    <form onSubmit={handleSubmit}>
      <input type="text"
      placeholder="Enter a task"
      value={title}
      onChange={(event)=>setTitle(event.target.value)}
      />
      <button type="submit" className="btn-add">Add Task</button>
      {errortitle && <p>{errortitle}</p>}
    </form>
  )
}