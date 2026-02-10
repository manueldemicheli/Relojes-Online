import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../asyncMock/data";
import ItemList from "./ItemList";
import Loader from "./Loader";
import { db } from "../service/firebase";
import { collection, getDocs, Query, query, where } from "firebase/firestore";
import { add } from "firebase/firestore/pipelines";
import { products } from "../asyncMock/data";
import { addDoc } from "firebase/firestore";

const ItemListContainer = ({ mensaje }) => {
  const [data, setData] = useState([]);
  const [Loading, setLoading] = useState(false);
  const { categoryId } = useParams();


useEffect(() => {
  setLoading(true);

  //Conectar a nuestra coleccion de firebase
  const prodCollection = categoryId ? query (collection (db, "productos"), where ("category", "==", categoryId)) : collection(db, "productos");

  //Pedir los documentos de firebase
  getDocs(prodCollection)
    .then((res) => { //Tratamos la promesa
      console.log(res);
      console.log(res.docs);

      //Limpiar y obtener los datos
      const list = res.docs.map((doc) => {
        return {
          id: doc.id,
          ...doc.data()
        };
      });
      console.log(list);
      setData(list);
    })
    .catch(err => console.log(err))
    .finally(() => setLoading(false));

}, [categoryId]);


//PROMESA

//  useEffect(() => {
//    setLoading(true);

//    getProducts()
//      .then(res => {
//        if (categoryId) {
//          setData(res.filter(prod => prod.category === categoryId));
//        } else {
//          setData(res);
//        }
//      })
//      .catch(err => console.log(err))
//      .finally(() => setLoading(false));
//  }, [categoryId]);


  return (

      <> 
      
      {

          Loading
          ? <Loader />

          : <div className="item-list-container">
     <h2>
  {categoryId
    ? `Categoría: ${categoryId}`
    : mensaje}
</h2>

      <ItemList data={data} />
    </div>

      }

      </>
      

  );
};

export default ItemListContainer;

