import { createContext, useEffect, useState } from "react";


export const ShoppingCartContext = createContext(null);

function ShoopingCartProvider({children}){

 const [loading, setLoading] = useState(true);
 const [listOfProducts, setListOfProducts] = useState([]);
 const [productDetails, setProductDetails] = useState(null);
 const [cartItems, setCartItems] = useState([])

async function  fetchListOfProducts() {
    const apiResponse = await fetch('https://dummyjson.com/products')
    const result = await apiResponse.json();
    
    console.log(result);

    if(result && result?.products) {
        setListOfProducts(result?.products)
        setLoading(false)
    }
}

function handleAddToCart(getProductDetails){
 console.log(getProductDetails)
}

let cpyExistingCartItems = [...cartItems]
const findIndexOfCurrentItem = cpyExistingCartItems.findIndex(cartItem => cartItem.id === getProductDetails.id )

console.log(findIndexOfCurrentItem)

if(findIndexOfCurrentItem === -1){
  cpyExistingCartItems.push({
    ...getProductDetails,
    quantity : 1,
    totalPrice : getProductDetails?.price
  })
  
} else {

}

console.log(cpyExistingCartItems, "cpyExistingCartItems");
 useEffect(()=>{
   fetchListOfProducts()
 },[])

console.log(listOfProducts)

    return ( <ShoppingCartContext.Provider 
    value={{listOfProducts, 
    loading, 
    setLoading,
     productDetails, 
     setProductDetails,
     handleAddToCart,
     }}>
      {children}  
    </ShoppingCartContext.Provider>
    );
}


export default ShoopingCartProvider;