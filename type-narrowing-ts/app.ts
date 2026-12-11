enum CouponStatus{
  ACTIVE="Active",
  EXPIRED="Expired"
}

interface CouponEntry {
  couponCode: string;
  discount: number;
  status:CouponStatus;
}
interface ManulDiscount{
  percentage:number;
}
const coupon: CouponEntry = {
  couponCode: "SAVE10",
  discount: 10,
  status:CouponStatus.ACTIVE,
};

const manulDiscount:ManulDiscount={
  percentage:15,
};

function couponDiscount(customerInput: unknown): string {
  if (typeof customerInput !== "object"||customerInput===null) {
    return "Invalid discount input";
  }

  if ("couponCode"in customerInput && "discount" in customerInput) {
    return `couponCode:${customerInput.couponCode},Discount:${customerInput.discount}%`;
  }
  if("percentage"in customerInput){
    return `Manual Discount: ${customerInput.percentage}%`;
  }
  return "Invalid discount type";
}
function checkCouponStatus(entry:CouponEntry|null):string{
  if (entry===null){
    return"Invalid Coupon";
  }
  if(entry.status===CouponStatus.EXPIRED){
    return "coupon Expired";
  }
  return `Discount applied:${entry.discount}%`
}
console.log(couponDiscount(coupon)); 
console.log(couponDiscount(manulDiscount)); 
console.log(couponDiscount(10)); 
console.log(checkCouponStatus(coupon));       

function describeCouponInput(code?: string): string {
  if (code) {
    return `Coupon entered: ${code}`;
  }

  return "No coupon entered";
}

console.log(describeCouponInput("SAVE10")); 
console.log(describeCouponInput(""));       
console.log(describeCouponInput());         


const checkoutError=new Error("Coupon Expired");
const checkoutDate=new Date("2026-12-10");

function CheckoutResult(result:Date|Error):string{
  if(result instanceof Error){
    return `Checkout failed:${result.message}`;
  }
  const date=result.toISOString().slice(0,10);
  return `Coupon applies on ${date}`
}
console.log(CheckoutResult(checkoutError));
console.log(CheckoutResult(checkoutDate));

class CardPayment{
  lastFourDigits: string;
  constructor(lastFourDigits:string){
    this.lastFourDigits=lastFourDigits
  }
}
class CashPayment{
  amount: number;
  constructor(amount:number){
    this.amount=amount
  }
}
function PaymentMethod(method:CardPayment|CashPayment):string{
  if(method instanceof CardPayment){
    return `payment with card ending  ${method.lastFourDigits}`
  }
    
    return `Cash received is ${method.amount}`
  
}
const cardPayment=new CardPayment("1234");
const cashPayment=new CashPayment(500);
console.log(PaymentMethod(cardPayment));
console.log(PaymentMethod(cashPayment));


interface DeliveryOrder {
method: "delivery";
address:string;
postalCode?: string
}

interface PickupOrder{
  method:"pickup";
  storeName:string;
}
type Order = DeliveryOrder | PickupOrder;
function orderUnion(order:Order):string{
  if(order.method==="delivery"){
    return `Delivery Address:${order.address}`;
  }
  return `Picup Address:${order.storeName}`;
}
console.log(orderUnion({method:"delivery",address:"xyz"}));
console.log(orderUnion({method:"pickup",storeName:"abc"}));


//utility types

//Partials
function updateCoupon(update:Partial<CouponEntry>):string{
  if (update.discount === undefined) {
    return "No discount provided";
  }
  return `Updated discount:${update.discount}%`
}
console.log(updateCoupon({discount:15}));
console.log(updateCoupon({}));
//Pick
function ReceiptCoupon(
  receipt:CouponEntry
):Pick<CouponEntry,"couponCode"|"discount">{
  return {
    couponCode:receipt.couponCode,
    discount:receipt.discount
  };
}
console.log(ReceiptCoupon(coupon));
 
//Omit
function StatusCheck(
  status:CouponEntry
):Omit<CouponEntry,"couponCode" | "discount">{
  return {
    status:coupon.status
    
  };
}
console.log(StatusCheck(coupon));
//Record
function printDiscount(discounts:Record<string,number>,code:string):void{
  console.log(discounts[code]);
}
printDiscount({SAVE10:10,SAVE20:20},"SAVE20");

//Required

function printShippingLabel(label:Required<DeliveryOrder>):string{
     return `postalCode is ${label.postalCode}`;
}
console.log(printShippingLabel({
  method: "delivery",
  address: "12 Park Road",
  postalCode: "560001",
}));