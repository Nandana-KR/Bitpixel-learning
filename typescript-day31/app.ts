const price:number=10; 
console.log(price);

const user :{
  name: string,
  age: number,
  isActive: boolean,
  role?:string
}[]=[
{
    name: "John",
    age: 25,
    isActive: true,
    role: "Admin"
  },
  {
    name: "Sara",
    age: 22,
    isActive: false
  }
];
console.log(user);
console.log(user[0]?.name);
console.log(user[5]?.name);


function greet(name: string,age?:number): string {
  if (age !== undefined) {
    return `Hello, ${name}! Your age is ${age}!`;
  } else {
    return `Hello, ${name}!`;
  }
}

console.log(greet("John",25));
console.log(greet("sara"));

function add(x:number,y:number):number{
  return x+y;
}
console.log(add(10,20));
//console.log(add("10",20));

function capitalize(name:string):string{
  return name.toLocaleUpperCase();
}
console.log(capitalize("hello"));

function sumPrices(array:number[]):number{
  let sum:number=0;
  for(let i=0;i<array.length;i++){
    sum= sum+array[i]!;
  }
  return sum;
}
console.log(sumPrices([10,20,30]));

function isEven(x:number[]):boolean[]{
  const result:boolean[]=[];
 for(const num of x){
  if(num%2!==0){
    result.push(false);
  }else{
    result.push(true);
  }
 }
 return result;
}
console.log(isEven([4,7,0]))

const numbers: number[] = [10, 20, 30, 40];

const result = numbers.filter((num) => num > 20);
console.log(result);

//Interface

interface Details{
  name:string;
  age:number;
  salary:number;
  getName?:()=>void;
}
let userDetail:Details={
  name:"Nandana",
  age:20,
  salary:100,
  getName(){
    console.log(this.name)
  }
};
let AdminDetail:Details={
  name:"Nandana",
  age:20,
  salary:100,
};
//let userDetail:{name:string;age:number;salary:number}={
//  name:"Nandana",
//  age:20,
//  salary:100,
//};

//let AdminDetail:{name:string;age:number;salary:number}={
//  name:"Nandana",
//  age:20,
//  salary:100,
//};


//Type

//type Contents={
//  name:string;
//  age:number|string;
//  salary:number;
//  getName?:()=>void;
//}

//let userContent:Contents={
//  name:"Nandana",
//  age:"20",
//  salary:100,
//  getName(){
//    console.log(this.name)
//  }
//};

type UserProfile={
  name:string;
  age:number;
};

type AdminProfile=UserProfile&{
  role:string;
}

const userProfile:UserProfile={
  name:"Nandana",
  age:20,
};
const adminProfile:AdminProfile={
  name:"Nandana",
  age:20,
  role:"Admin",
};
function getDetails<T>(details:T):T{
  return details;
}
const userValue=getDetails(userProfile);
const adminValue=getDetails(adminProfile);




interface Product{
readonly id:number;
  name:string;
  price:number;
  quantity:number;
  category?:string;
}

interface Supplier{
readonly id:number;
  name:string;
  email:string;
}

const items:Product[]=[{
  id:101,
  name:"shoe",
  price:1500,
  quantity:1,
  category:"footwears"
},
{
  id:102,
  name:"shirt",
  price:1800,
  quantity:1,
}]

const agent:Supplier[]=[{
  id:1,
  name:"Anu",
  email:"abc@gmail.com"
},
{
  id:2,
  name:"Binu",
  email:"xyz@gmail.com"
}]


function findById<T extends {id:number}>(
  list:T[],
  id:number)
  :T|undefined{
   return list.find((item)=>item.id===id);
}
const pId=findById(items,102);
console.log(pId);
const AId=findById(agent,2);
console.log(AId);

interface DiscountedProduct extends Product{
  discountPercentage:number;
}

function getFinalPrice<T extends{price:number}>(
  product:T,
  discountPercentage:number
):number{
  const discountAmount = product.price * (discountPercentage / 100);
  return product.price - discountAmount;
}
if(pId){
  console.log(getFinalPrice(pId,20));
}

function printProductDetail<T extends Product,U extends keyof T>(Product:T,key:U){
  return Product[key];
}
if(pId){
  console.log(printProductDetail(pId,"name"));
}



enum MembershipStatus {
  Active = "ACTIVE",
  Pending = "PENDING",
  Expired = "EXPIRED"
}

interface Member {
  id: number;
  name: string;
  status: MembershipStatus;
}

function updateStatus(status: MembershipStatus): void {
  console.log(status);
}

const member: Member = {
  id: 101,
  name: "Nandana",
  status: MembershipStatus.Active
};

updateStatus(member.status);

interface SearchResult<T>{
  matches:T[];
  total:number;
}

const productResult:SearchResult<Product>={
  matches:items,
  total:items.length,
}

const supplierResult:SearchResult<Supplier>={
  matches:agent,
  total:agent.length,
}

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
console.log(searchByName(items, "SHOE"));
console.log(searchByName(agent, "Binu"));