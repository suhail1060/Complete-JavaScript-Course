//exporting module

console.log('Exporting module');

//blocking code
// console.log('started blocking');
// await fetch('https://jsonplaceholder.typicode.com/posts');
// console.log('stopped blocking');

const shippingCost=10;
export const cart=[];


export const addToCart=function(product, quantity){
    cart.push({product,quantity});
    console.log(`${quantity} ${product} added to cart`);
}

const totalPrice=230;
const totalQuantity=3;

export {totalPrice, totalQuantity as tq};

export default function(product, quantity){
    cart.push({product,quantity});
    console.log(`${quantity} ${product} added to cart`);
}
