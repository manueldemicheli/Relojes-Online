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

  
  const prodCollection = categoryId ? query (collection (db, "productos"), where ("category", "==", categoryId)) : collection(db, "productos");

  
  getDocs(prodCollection)
    .then((res) => { 

     
      const list = res.docs.map((doc) => {
        return {
          id: doc.id,
          ...doc.data()
        };
      });
      
      setData(list);
    })
    .catch(err => console.log(err))
    .finally(() => setLoading(false));

}, [categoryId]);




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

