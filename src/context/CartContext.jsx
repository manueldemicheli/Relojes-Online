import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

const LocalStorageCart = JSON.parse(localStorage.getItem("cart")) || [];

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState(LocalStorageCart);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addItem = (item, qty) => {

    if (isInCart(item.id)) {

      setCart(
        cart.map((prod) =>
          prod.id === item.id
            ? { ...prod, quantity: prod.quantity + qty }
            : prod
        )
      );

    } else {

      setCart([...cart, { ...item, quantity: qty }]);

    }
  };

  const clear = () => {
    setCart([]);
  };

  const removeItem = (id) => {
    setCart(cart.filter(prod => prod.id !== id));
  };

  const isInCart = (id) => {
    return cart.some(prod => prod.id === id);
  };

  const total = () => {
    return cart.reduce((acc, prod) => acc + (prod.price * prod.quantity), 0);
  };

  const cartQuantity = () => {
    return cart.reduce((acc, prod) => acc + prod.quantity, 0);
  };

  const itemQuantity = (id) => {
    const product = cart.find(prod => prod.id === id);
    return product ? product.quantity : 0;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        clear,
        removeItem,
        isInCart,
        total,
        cartQuantity,
        itemQuantity
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
