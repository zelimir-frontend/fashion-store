import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './jsx/Layout';
import Home from './jsx/Home';
import Shop from './jsx/Shop';
import ProductDetails from './jsx/ProductDetails';
import Login from './jsx/Login';
import Register from './jsx/Register';
import Cart from './jsx/Cart';
import Checkout from './jsx/Checkout';
import AboutUs from './jsx/AboutUs';

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="products" element={<Shop />} />
            <Route path="sale" element={<Shop />} />
            <Route path="products/:id" element={<ProductDetails />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="aboutUs" element={<AboutUs />} />
          </Route>
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;