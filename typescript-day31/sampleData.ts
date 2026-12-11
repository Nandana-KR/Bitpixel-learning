import type{Product,Supplier} from './models.ts'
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

export default { items, agent };