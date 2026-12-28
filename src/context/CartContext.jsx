import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Učitavanje korpe iz localStorage-a pri pokretanju
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Učitavanje ulogovanog korisnika iz sessionStorage-a
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Čuvanje korpe u localStorage svaki put kada se promeni
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Dodavanje proizvoda u korpu (ili povećanje količine ako već postoji isti id + size)
  const addToCart = (product) => {
    const size = product.size || 'S';
    const quantityToAdd = product.quantity || 1;

    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.id === product.id && (item.size || 'S') === size
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id && (item.size || 'S') === size
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
      }
      return [...prevCart, { ...product, size, quantity: quantityToAdd }];
    });
  };

  const increaseQuantity = (id, size) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        const matches = size !== undefined ? item.id === id && item.size === size : item.id === id;
        return matches ? { ...item, quantity: item.quantity + 1 } : item;
      })
    );
  };

  const decreaseQuantity = (id, size) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        const matches = size !== undefined ? item.id === id && item.size === size : item.id === id;
        return matches && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item;
      })
    );
  };

  const removeFromCart = (id, size) => {
    setCart((prevCart) =>
      prevCart.filter((item) =>
        size !== undefined ? !(item.id === id && item.size === size) : item.id !== id
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Ukupan iznos korpe
  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        totalAmount,
        user,
        setUser
      }}
    >
      {children}
    </CartContext.Provider>
  );
};