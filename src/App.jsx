import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import NavBarComponent from './components/NavBarComponent.jsx'
import ItemListContainer from './components/ItemListContainer.jsx'
import ItemDetailContainer from './components/ItemDetailContainer.jsx'
import { CartProvider } from './context/CartContext.jsx'
import CartContainer from './components/CartContainer.jsx'
import CheckOut from "./components/CheckOut";


function App() {
  return (
    <BrowserRouter>

      <CartProvider>

      <NavBarComponent />

      <Routes>
        <Route
          path="/"
          element={<ItemListContainer mensaje="Bienvenidos a la Tienda de Relojes" />}
        />

        <Route
          path="/category/:categoryId"
          element={<ItemListContainer mensaje="Categoría seleccionada" />}
        />

        <Route
          path="/item/:itemId"
          element={<ItemDetailContainer />}
        />

        <Route path= "/cart" element={<CartContainer />} />

        <Route path= "/checkout" element={<CheckOut />} />

      </Routes>

      </CartProvider>

    </BrowserRouter>
  )
}

export default App