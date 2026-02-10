import { Link } from "react-router-dom";

const EmptyCart = () => {
  return (
    <div className="text-center mt-5">
      <h2 className="mb-3">Tu carrito está vacío 🛒</h2>
      <p className="mb-4">Agregá productos para empezar tu compra.</p>

      <Link to="/" className="btn btn-dark">
        Ver productos
      </Link>
    </div>
  );
};

export default EmptyCart;