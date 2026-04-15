import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({children}) => {

const [cart,setCart] = useState([]);

const addToCart = (product) => {

const exist = cart.find(item => item.name === product.name);

if(exist){
setCart(
cart.map(item =>
item.name === product.name
? {...item, qty:item.qty + 1}
: item
)
);
}
else{
setCart([...cart,{...product,qty:1}]);
}

};

return(
<CartContext.Provider value={{cart,addToCart,setCart}}>
{children}
</CartContext.Provider>
);

};