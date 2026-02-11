import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { collection, serverTimestamp, addDoc } from "firebase/firestore";
import { db } from "../service/firebase";
import { Link } from "react-router-dom";
import EmptyCart from "./EmptyCart";
import { useForm } from "react-hook-form";

const CheckOut = () => {

  const { cart, total, clear } = useContext(CartContext);
  const [orderId, setOrderId] = useState(null);
  const [process, setProcess] = useState(false);

  const { register, handleSubmit, formState: { errors }, getValues } = useForm();

  const crearOrden = (buyer) => {

    setProcess(true);

    const orden = {
      comprador: buyer,
      compras: cart,
      total: total(),
      date: serverTimestamp(),
    };

    const ventas = collection(db, "orders");

    addDoc(ventas, orden)
      .then((res) => {
        setOrderId(res.id);
        clear();
      })
      .catch((error) => console.log(error))
      .finally(() => setProcess(false));
  };

  if (!cart.length && !orderId) {
    return <EmptyCart />;
  }

  return (
     <div className="main-container">
    <>
      {
        orderId ? (
          <div>
            <h1>Gracias por tu compra!</h1>
            <h2>Tu número de orden es: {orderId}</h2>
            <Link to="/" className="btn btn-dark">Volver al inicio</Link>
          </div>
        ) : (
          <div>
            <h1>Complete los datos por favor</h1>

            <form className="p-4 border rounded shadow-sm bg-light" onSubmit={handleSubmit(crearOrden)}>

              <input className="form-control" type="text" placeholder="Ingrese su Nombre"
                {...register("name", { required: true, minLength: 3 })}
              />
              {errors.name?.type === "required" && <p className="text-danger">El nombre es requerido</p>}
              {errors.name?.type === "minLength" && <p className="text-danger">El nombre debe tener al menos 3 caracteres</p>}

              <input className="form-control" type="text" placeholder="Ingrese su Apellido"
                {...register("lastname", { required: true, minLength: 3 })}
              />
              {errors.lastname?.type === "required" && <p className="text-danger">El apellido es requerido</p>}
              {errors.lastname?.type === "minLength" && <p className="text-danger">El apellido debe tener al menos 3 caracteres</p>}

              <input className="form-control" type="email" placeholder="Ingrese su Email"
                {...register("email", { required: true })}
              />
              {errors.email?.type === "required" && <p className="text-danger">El email es requerido</p>}

              <input className="form-control" type="email" placeholder="Repita su Email"
                {...register("email2", {
                  required: true,
                  validate: (value) => getValues("email") === value || "Los emails no coinciden"
                })}
              />
              {errors.email2?.type === "required" && <p className="text-danger">La confirmación de email es requerida</p>}
              {errors.email2 && <p className="text-danger">{errors.email2.message}</p>}

              <button type="submit" className="btn btn-success" disabled={process}>
                {process ? "Procesando Orden..." : "Generar Orden"}
              </button>

            </form>
          </div>
        )
      }
    </>
    </div>
  );
};

export default CheckOut;