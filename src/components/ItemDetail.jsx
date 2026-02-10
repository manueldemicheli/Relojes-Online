import { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext.jsx';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import ItemCount from './ItemCount';
import { Link } from 'react-router-dom';

const ItemDetail = ({ producto }) => {
const [purchase, setPurchase] = useState(false);
const {addItem} = useContext(CartContext)

const onAdd = (cantidad) => {

  console.log(`Agregaste ${cantidad} del producto ${producto.name} al carrito`)
  addItem(producto, cantidad)
  setPurchase(true)

}


  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={producto.img} />
      <Card.Body>
        <Card.Title>{producto.name}</Card.Title>
        <Card.Text>{producto.description}</Card.Text>
        <Card.Text>Precio: ${producto.price},00</Card.Text>
        <Card.Text>Stock disponible: <strong>{producto.stock}</strong></Card.Text>
        
        {purchase ? <Link className = "btn btn-dark " to= "/cart"> Ir al carrito </Link> : <ItemCount stock={producto.stock} initial={1} onAdd={onAdd} />}
      </Card.Body>
    </Card>
  );
};

export default ItemDetail;