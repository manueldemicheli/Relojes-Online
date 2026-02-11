import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import CartView from "./CartView";
import EmptyCart from "./EmptyCart";

const CartContainer = () => {

const { cart } = useContext(CartContext);

return (
  <div className="main-container">
    {cart.length ? <CartView /> : <EmptyCart />}
  </div>
);
};

export default CartContainer;