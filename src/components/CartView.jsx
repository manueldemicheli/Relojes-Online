import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const CartView = () => {
const {cart, removeItem, clear, total} = useContext(CartContext)

  return (
    <div>
      <h1>Tu Carrito de Compras</h1>
      <div>

       {cart.map((compra) => (

            <div key ={compra.id} style ={{display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", padding: "2rem"}} >
            <img src= {compra.img} alt={compra.name} style={{width: "10rem"}} />
            <span>{compra.name}</span>
            <span>${compra.price}</span>
            <span>cantidad: {compra.quantity}</span>
            <span>Precio Final: ${compra.price * compra.quantity}</span>
            <button className="btn btn-danger" onClick={()=> removeItem (compra.id)}>X</button>
            </div>

       ))}

       <div>
        
        <span>Total a pagar: ${total()},00</span>

       </div>

       <div style ={{display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", padding: "2rem"}}>
        <Link to="/checkout" className="btn btn-success">Finalizar Compra</Link>
        <button className="btn btn-danger" onClick={clear}>Vaciar Carrito</button>

       </div>




      </div>
    </div>
  );
};

export default CartView;