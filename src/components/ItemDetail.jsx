import { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext.jsx';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import ItemCount from './ItemCount';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';



const ItemDetail = ({ producto }) => {
const [purchase, setPurchase] = useState(false);
const {addItem, itemQuantity} = useContext(CartContext)

const stockActual = producto.stock - itemQuantity(producto.id)

const onAdd = (cantidad) => {

  console.log(`Agregaste ${cantidad} del producto ${producto.name} al carrito`)
  addItem(producto, cantidad)
  setPurchase(true)
Swal.fire({
  position: 'center',  // ahora centrado
  icon: 'success',
  title: 'Producto agregado al carrito',
  text: `Agregaste ${cantidad} del producto ${producto.name} al carrito`, 
  showCancelButton: false,
  showConfirmButton: false,
  timer: 1500,
  customClass: {
    popup: 'mi-swal-popup',   
    title: 'mi-swal-title'    
  }
})
}


return (
  <Card style={{ width: '18rem', backgroundColor: '#f0f0f0' }}> 
    <Card.Img variant="top" src={producto.img} />
    <Card.Body style={{ backgroundColor: '#e0e0e0' }}> 
      <Card.Title>{producto.name}</Card.Title>
      <Card.Text>{producto.description}</Card.Text>
      <Card.Text>Precio: ${producto.price},00</Card.Text>
      <Card.Text>Stock disponible: <strong>{stockActual}</strong></Card.Text>

      {purchase ? (
        <Link 
          to="/cart" 
          className="btn" 
          style={{ backgroundColor: '#7BAFD4', border: 'none', color: 'white' }}
        >
          Ir al carrito
        </Link>
      ) : (
        <ItemCount stock={stockActual} initial={1} onAdd={onAdd} />
      )}
    </Card.Body>
  </Card>
);
};

export default ItemDetail;