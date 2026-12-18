import { useContext } from "react";
import { CountContext } from "./App";
function InnerCard(){
  const {count}=useContext(CountContext);
  return <span>Prop drilling;count{count}</span>
}


export default function Card(){
  const {count}=useContext(CountContext);
  return(
    <div>
      <h1>My Card</h1>
      <hr/>
      <p>Current Count is:{count}</p>
      <InnerCard/>
    </div>
  );
}