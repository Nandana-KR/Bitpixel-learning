export interface Product{
readonly id:number;
  name:string;
  price:number;
  quantity:number;
  category?:string;
}

export interface Supplier{
readonly id:number;
  name:string;
  email:string;
}
export interface SearchResult<T>{
  matches:T[];
  total:number;
}