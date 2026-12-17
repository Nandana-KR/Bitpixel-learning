import { useState } from 'react'
import './App.css'
import Counter from './Counter'
import Card from './Card';
function App() {
    const[count,setCount]=useState(0)
    const[count2,setCount2]=useState(0)
  return(
    <div>
      <h1>Counter Dashboard</h1>

      <Counter count={count} setCount={setCount}/>
      <Card count={count}/>
      <Counter count={count2} setCount={setCount2}/>    
      <Card count={count2} />
    </div>
  )
  
}
export default App;
