
import type { Product } from './Product'
//function ProductCard({title,price}){
//function ProductCard({ products }: { products: Product[] }){
function ProductCard({
  products,
  onAddToCart
}: {
  products: Product[];
  onAddToCart: () => void;
}) {
  return(
    <div className="products-container">
      {/*<h2>{title}</h2>*/}
      {/*<p>{price}</p>*/}
      
      {
        products.map((item)=>(
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.title} className="product-image" />
            <h2>{item.title}</h2>
            <p>Brand:{item.brand??"No brand available"}</p>
            <p>Price:Rs.{item.price}</p>
            
            <button onClick={() => onAddToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))
      }
    </div>
  )
}

export default ProductCard;