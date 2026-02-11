import React from 'react'
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

const Item = ({ producto }) => {
  return (
<Card style={{ width: "18rem", backgroundColor: "#f0f0f0" }}>
  <Card.Img variant="top" src={producto.img} />
  <Card.Body style={{ backgroundColor: "#e0e0e0" }}>
    <Card.Title>{producto.name}</Card.Title>
    <Card.Text>${producto.price},00</Card.Text>

    <Link to={`/item/${producto.id}`}>
<Button style={{ backgroundColor: "#7BAFD4", border: "none" }}>
  Información
</Button>
    </Link>
  </Card.Body>
</Card>
  );
};

export default Item;