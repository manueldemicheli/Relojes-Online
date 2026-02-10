import { createContext, useState } from "react";
import { SiQuicktype } from "react-icons/si";

// Crear conexto

export const CartContext = createContext()

// Crear el proveedor

export const CartProvider = ({children}) => {
const [cart, setCart] = useState([])

        //Funciones (herramientas)

const addItem = (item, qty) => {

    //console.log(item, qty)
    //console.log ({...item, qty})

    if(isInCart(item.id)){
        //ya existe, modificar cantidades.
        setCart (
            cart.map((prod) => {
            if(prod.id === item.id) {
                return {...prod, quantity: prod.quantity + qty}
            } else {
                return prod
            }
            })
        )
    }else{
            //no existe, agregar al carrito.

        setCart([...cart, {...item, quantity:qty}])
    }

}

const clear = () => {

    setCart([])

}   

const removeItem = (id) => {

    setCart(cart.filter(prod => prod.id !== id))

}

const isInCart = (id) => {

    return cart.some(prod => prod.id === id)     
    
}

const total = () => {

    return cart.reduce ((acc, prod) => acc + (prod.price * prod.quantity), 0)


}

const cartQuantity = () => {

    return cart.reduce((acc, prod) => acc += prod.quantity, 0)


}

    return (
        <CartContext.Provider value={{cart, addItem, clear, removeItem, isInCart, total, cartQuantity}}>
            {children}
        </CartContext.Provider>
    )
}       

