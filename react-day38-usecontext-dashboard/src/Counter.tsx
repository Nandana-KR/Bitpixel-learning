import { useContext, useState, type Dispatch, type SetStateAction } from "react"
import { CountContext } from "./App"
type CounterProps = {
  count: number
  setCount: Dispatch<SetStateAction<number>>
}

export default function Counter(){
  const{count,setCount}=useContext(CountContext);
  function Increment(setter:Dispatch<SetStateAction<number>>){
    setter(previous=>previous+1)
  }
  function Decrement(setter:Dispatch<SetStateAction<number>>){
    setter(previous=>previous-1)
  }
  function Reset(setter:Dispatch<SetStateAction<number>>){
    setter(0)
  }

  return(
    <div>
      <p>Count:{count}</p>
      <button onClick={()=>Increment(setCount)}>+</button>
      <button onClick={()=>Decrement(setCount)}>-</button>
      <button onClick={()=>Reset(setCount)}>Reset</button>
    </div>
  )
}


