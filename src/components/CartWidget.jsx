import React from "react";
import Badge from 'react-bootstrap/Badge';
import { IoCart } from "react-icons/io5";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartWidget = () => {
const {cart, cartQuantity} = useContext(CartContext)    


    return (

        <div>

        <IoCart className="cart-icon" />
        {cart.length > 0 && <Badge bg="danger">{cartQuantity()}</Badge>}
        </div>

    );
}   

export default CartWidget;  

