import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "./Loader";
import ItemDetail from "./ItemDetail";
import { db } from "../service/firebase";
import { doc, getDoc } from "firebase/firestore";

const ItemDetailContainer = () => {
  const { itemId } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [invalid, setInvalid] = useState(null);

  useEffect(() => {
    const docRef = doc(db, "productos", itemId);

    getDoc(docRef)
      .then((res) => {
        if (res.data()) {
          setProducto({
            id: res.id,
            ...res.data()
          });
        } else {
          setInvalid(true);
        }
      }) 
      .catch(err => console.log(err))
      .finally(() => setCargando(false));

  }, [itemId]);

  return (
    <div className="main-container">
      {invalid ? (
        <div className="d-flex flex-column justify-content-center align-items-center vh-75 text-center">
          <h2 className="mb-3">Producto no encontrado</h2>
          <Link className="btn btn-dark" to="/">
            Volver al inicio
          </Link>
        </div>
      ) : cargando ? (
        <Loader />
      ) : (
        <div className="d-flex justify-content-center align-items-center vh-75">
          <ItemDetail producto={producto} />
        </div>
      )}
    </div>
  );
};

export default ItemDetailContainer;