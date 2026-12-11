function findById<T extends {id:number}>(
  list:T[],
  id:number)
  :T|undefined{
   return list.find((item)=>item.id===id);
}
export default findById;
