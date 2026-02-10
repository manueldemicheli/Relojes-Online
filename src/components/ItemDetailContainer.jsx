import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../asyncMock/data";
import Loader from "./Loader";
import ItemDetail from "./ItemDetail";
import { db } from "../service/firebase";
import { doc, getDoc } from "firebase/firestore";




const ItemDetailContainer = () => {
  const { itemId } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [invalid, setInvalid] = useState(null);

//Firebase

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
    }) // ← ESTA es la llave que te faltaba
    .catch(err => console.log(err))
    .finally(() => setCargando(false));

}, [itemId]);


//Promesa  
//  useEffect(() => {
//    getProductById(itemId)
//      .then(res => setProducto(res))
//      .catch(err => console.log(err))
//      .finally(() => setCargando(false));
//  }, [itemId]);

if (invalid) {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-75 text-center">
      
      <h2 className="mb-3">Producto no encontrado</h2>

      <Link className="btn btn-dark" to="/">
        Volver al inicio
      </Link>

    </div>
  );
}


return (
  <>
    {cargando ? (
      <Loader />
    ) : (
      <ItemDetail producto={producto} />
    )}
  </>
);
};

export default ItemDetailContainer;