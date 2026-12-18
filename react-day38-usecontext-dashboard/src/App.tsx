import { createContext, useState, type Dispatch, type SetStateAction } from 'react'
import './App.css'
import Counter from './Counter'
import Card from './Card';
export const CountContext = createContext<{
  count: number
  setCount: Dispatch<SetStateAction<number>>
}>({
  count: 0,
  setCount: () => {}
})
function App() {
    const[count,setCount]=useState(0)
    const[count2,setCount2]=useState(0)
  return(
    <div>
      <h1>Counter Dashboard</h1>
      <CountContext.Provider value={{count, setCount}}>
        <Counter />
        <Card />
      </CountContext.Provider>s

      <CountContext.Provider value={{count: count2, setCount: setCount2}}>
        <Counter />
        <Card />
      </CountContext.Provider>
    </div>
  )
  
}
export default App;
