import { useState } from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { collection, serverTimestamp } from "firebase/firestore";
import { db } from "../service/Firebase.jsx";
import { addDoc } from "firebase/firestore";
import { Link } from "react-router-dom";
import EmptyCart from "./EmptyCart";






const CheckOut = () => {
const [buyer, setBuyer] = useState({})
const [validEmail, setValidEmail] = useState("")
const {cart, total, clear} = useContext(CartContext)
const [orderId, setOrderId] = useState(null)
const [error, setError] = useState(null)
const [process, setProcess] = useState(false)   






const buyerData = (e) => {
  setBuyer({
    ...buyer,
    [e.target.name]: e.target.value
  })
}

const finalizarCompra = (e) => {
  e.preventDefault()

if (!buyer.name || !buyer.lastname || !buyer.email || !validEmail) {

  setError("Por favor complete todos los campos") 

} else if (buyer.email !== validEmail) {

  setError("Los emails no coinciden")
} else {

    setProcess(true)

    setError(null)
  
  let orden = {

    comprador: buyer,
    compras: cart,
    total: total(),
    date: serverTimestamp(),
    }

const ventas = collection(db, "orders")

addDoc(ventas, orden)
.then((res) => setOrderId(res.id))
clear()
.catch ((error) => console.log(error))

.finally (() => setProcess(false))

}
}

console.log(buyer)


if (!cart.length && !orderId) { 

    return <EmptyCart />

}


  return (

    <>
    {
        orderId ? <div>

            <h1>Gracias por tu compra!</h1>
            <h2>Tu número de orden es: {orderId}</h2>
            <Link to="/" className="btn btn-dark">Volver al inicio</Link>

        </div>
        : <div>
                
      <h1>Complete los datos por favor</h1>
      {error && <span style={{color: "red", fontWeight: "bold"}}>{error}</span>}
        <form className= "p-4 border rounded shadow-sm bg-light" onSubmit={finalizarCompra}>
        
        <input className="form-control" name = "name" type="text" placeholder="Ingrese su Nombre" onChange={buyerData}/>
        <input className="form-control" name = "lastname" type="text" placeholder="Ingrese suApellido" onChange={buyerData}/>
        <input className="form-control" name = "email" type="email" placeholder="Ingrese su Email" onChange={buyerData}/>
        <input className="form-control" name = "email2" type="email" placeholder="Repita su Email" onChange={(e) => setValidEmail(e.target.value)} />
        <button type="submit" className="btn btn-success" disabled={process} >{process ? "Procesando Orden..." : "Generar Orden"} </button>
        </form>


    </div>


    }

    </>
  );
};

export default CheckOut;