// //importing module.
// // import {addToCart, totalPrice as price, tq} from './shoppingCart.js';
// console.log('Importing module');
// // addToCart('pen',4);

// // console.log(price,tq);

// import * as ShoppingCart from './shoppingCart.js';

// // ShoppingCart.addToCart('Book',3);
// // console.log(ShoppingCart.totalPrice);

import add, {cart} from './shoppingCart.js';
add('Pizza',3);
add('Pizza',3);
add('Pizza',3);


console.log(cart);

// // //topLevel await 
// // console.log('start fetching');
// // const res = await fetch('https://jsonplaceholder.typicode.com/posts');
// // const data = await res.json();
// // console.log(data);
// // console.log('some');

// const getLastPost=async function(){
//     const res=await fetch('https://jsonplaceholder.typicode.com/posts');
//     const data=await res.json();

//     return {title:data.at(-1).title, text:data.at(-1).body};
// }

// const lastPost=getLastPost();
// // console.log(lastPost);

// // lastPost.then(last=>console.log(last));

// const lastPost2=await getLastPost();
// // console.log(lastPost2);

// const shoppingCart2=(function(){
//     const cart=[];
//     const shippingCost=10;
//     const totalPrice=234;
//     const totalQuantity=23;

//     const addToCart=function(product, quantity){
//         cart.push({product,quantity});
//         console.log(`${quantity} ${product} added to cart`);
//     }

//     const orderStock=function(product,quantity){
//         console.group(`${quantity} ${product} ordered from supplier`);
//     }

//     return {
//         addToCart,
//         cart,
//         totalPrice,
//         totalQuantity
//     };
// })();

// shoppingCart2.addToCart('apple',3);
// console.log(shoppingCart2)


// // export.addToCart=function(product, quantity){
// //     cart.push({product,quantity});
// //     console.log(`${quantity} ${product} added to cart`);
// // }

// // cosnt {addToCarts}=requestAnimationFrame('./shoppingCart.js')


// import cloneDeep from './node_modules/lodash-es/cloneDeep.js';
import cloneDeep from 'lodash-es';

const state={
    cart:[
        {product:'bread',quantity:4},
        {product:'pizza',quantity:5},
    ],
    user:{loggedIn:true},
};

const stateClone=Object.assign({},state);
const stateDeepClone=cloneDeep(state);
state.user.loggedIn=false;
console.log(stateClone);
console.log(stateDeepClone);
console.log(89);


if(module.hot){
    module.hot.accept();
}

class Person{
    greeting='Hey';
    constructor(name){
        this.name=name;
        console.log(`${this.greeting}, ${this.name}`);
    }
}

const john=new Person('John');
console.log('Jonas'?? null);

console.log(cart.find(el=>el.quantity>2));


// import 'core-js/stable';