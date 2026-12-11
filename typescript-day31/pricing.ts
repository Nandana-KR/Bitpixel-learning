function getFinalPrice<T extends{price:number}>(
  product:T,
  discountPercentage:number
):number{
  const discountAmount = product.price * (discountPercentage / 100);
  return product.price - discountAmount;
}

export default getFinalPrice;