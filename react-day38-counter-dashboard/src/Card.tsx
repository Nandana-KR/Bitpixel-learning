function InnerCard({count}){
  return <span>Prop drilling;count{count}</span>
}


export default function Card({count}: { count: number }){
  return(
    <div>
      <h1>My Card</h1>
      <hr/>
      <p>Current Count is:{count}</p>
      <InnerCard count={count}/>
    </div>
  );
}