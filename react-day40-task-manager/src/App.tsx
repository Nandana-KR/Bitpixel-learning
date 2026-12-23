import { useState,useEffect} from 'react'
import type{Task} from'./type'

import './App.css'
import { TaskForm } from './components/TaskForm'
import { TaskDisplay } from './components/TaskDisplay'

function App() {
  const [tasks, setTasks] = useState<Task[]>(()=>{
  const savedTasks=localStorage.getItem("task")
  if(savedTasks){
    return JSON.parse(savedTasks)
  }
  return []
  })
  useEffect(()=>{
    localStorage.setItem("task",JSON.stringify(tasks))
  },[tasks])
  function addTask(title:string){
    const newTask:Task={
      id:Date.now(),
      title:title,
      completed:false,
    }
    setTasks(prevTasks => [...prevTasks, newTask])
  }
  function deleteTask(id:number){
      setTasks(prevTasks=>prevTasks.filter(task=>task.id!==id))
  }
  function toggleTask(id:number){
    setTasks(prevTasks=>prevTasks.map(task=>{
      if(task.id===id){
        return{...task,completed:!task.completed}
      }
      return task
    }  
    ))
  }
  function editTask(id:number,newTitle:string){
    setTasks(prevTasks=>prevTasks.map(task=>{
      if(task.id===id){
        return {...task,title:newTitle}
      }
      return task
    }))
  }
  return(
    <>
      <h1>Task Manager</h1>
      <TaskForm onAddTask={addTask} />
      <TaskDisplay tasks={tasks} onDeleteTask={deleteTask} onToggleTask={toggleTask} onEditTask={editTask}/>
    </>
  )
}
export default App