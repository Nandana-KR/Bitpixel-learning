
import type{SearchResult} from "./models.js"
function searchByName<T extends {name:string}>(
  result:T[],
  searchWord:string,
):SearchResult<T>{
const query=searchWord.toLowerCase();
const matches=result.filter((item)=>
item.name.toLowerCase().includes(query)
);
return{
  matches,
  total:matches.length,
};
}


export default searchByName;