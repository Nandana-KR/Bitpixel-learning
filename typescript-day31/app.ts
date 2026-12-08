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

type Contents={
  name:string;
  age:number|string;
  salary:number;
  getName?:()=>void;
}

let userContent:Contents={
  name:"Nandana",
  age:"20",
  salary:100,
  getName(){
    console.log(this.name)
  }
};

