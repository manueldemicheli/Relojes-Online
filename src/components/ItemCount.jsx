import { useState } from "react";
import Button from "react-bootstrap/Button";

const ItemCount = ({ stock = 10, initial = 1, onAdd }) => {
  const [count, setCount] = useState(initial);

  const incrementar = () => {
    if (count < stock) {
      setCount(count + 1);
    }
  };

  const decrementar = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  return (

    <>
    {
    stock > 0 
    
    ?    <div style={{ marginTop: "10px" }}>
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <Button variant="secondary" onClick={decrementar}>-</Button>
        <span style={{ fontSize: "18px" }}>{count}</span>
        <Button variant="secondary" onClick={incrementar}>+</Button>
      </div>

<Button 
  onClick={() => onAdd(count)}
  style={{ backgroundColor: '#7BAFD4', border: 'none', color: 'white' }}
>
  Agregar al carrito
</Button>
    </div>

    : <p>Producto sin stock</p>


    }

    </>

  );
};

export default ItemCount;