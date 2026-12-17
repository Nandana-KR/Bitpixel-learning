//import { useState } from 'react'
import './App.css'
import ProductCard from './ProductCard'
import type { Product } from './Product'
import laptop from './assets/laptop.png'
import desktop from './assets/desktop.jpg'
import headphones from './assets/headphone.jpg'
import Card from './Card'
const productsArray:Product[]=[
  {
    id:1,
    title:"Laptop",
    price:50000,
    brand:"DELL",
    image:laptop,
  },
  {
    id:2,
    title:"Desktop",
    price:80000,
    brand:"HP",
    image:desktop,

  },
  {
    id:3,
    title:"HeadPhone",
    price:3000,
    image:headphones,

  }
  
]
function App() {
  return (
    <div>
    {
      //Product.map((item) => (
        //<ProductCard 
        //key={item.id} 
        //title={item.title}
        //price={item.price}
        <ProductCard products={productsArray} onAddToCart={handleAddToCart}/>
      //))
      
    }
    {/*{
      <Card>
        <h1>Success</h1>
        <p>Product added successfully!</p>
      </Card>
    }
    {
      <Card>
        <h1>Failed</h1>
        <p>Something went wrong</p>
      </Card>
    }*/}
    </div>
  )
}
function handleAddToCart(product: Product) {
  console.log(product.title + " added to cart")
}
export default App;
