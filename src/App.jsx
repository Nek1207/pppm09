import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './components/Home'
import Cart from './components/Cart'
import Favorite from './components/Favorite'
import Footer from './components/Footer'
import useLocalStorage from './hooks/useLocalStorage'
import CookieConsent from "react-cookie-consent"

function App() {
  const [filterText, setFilterText] = useState('')
  const [cartItems, setCartItems] = useLocalStorage('cart', [])
  const [favoriteItems, setFavoriteItems] = useLocalStorage('favorite', [])

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)

      if (existingItem) {
        return prevItems
      } else {
        return [...prevItems, { ...product, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      )
    }
  }

  const clearCart = () => {
    setCartItems([])
  }

  const addToFavorite = (product) => {
    setFavoriteItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)
      if (existingItem) {
        return prevItems
      } else {
        return [...prevItems, product]
      }
    })
  }

  const removeFromFavorite = (productId) => {
    setFavoriteItems(prevItems => prevItems.filter(item => item.id !== productId))
  }

  const clearFavorite = () => {
    setFavoriteItems([])
  }

  const isInFavorite = (productId) => {
    return favoriteItems.some(item => item.id === productId)
  }

  const toggleFavorite = (product) => {
    if (isInFavorite(product.id)) {
      removeFromFavorite(product.id)
    } else {
      addToFavorite(product)
    }
  }
  return (
    <BrowserRouter>
      <Header
        count={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        filterText={filterText}
        setFilterText={setFilterText}
      />
      <Routes>
        <Route path="/" element={
          <Home
            addToCart={addToCart}
            filterText={filterText}
            cartItems={cartItems}
            favoriteItems={favoriteItems}
            toggleFavorite={toggleFavorite}
            isInFavorite={isInFavorite}
          />
        } />
        <Route path="/cart" element={
          <Cart
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
            clearCart={clearCart}
            toggleFavorite={toggleFavorite}
            isInFavorite={isInFavorite}
          />
        } />
        <Route path="/favorite" element={
          <Favorite
            favoriteItems={favoriteItems}
            clearFavorite={clearFavorite}
            addToCart={addToCart}
            cartItems={cartItems}
            toggleFavorite={toggleFavorite}
          />
        } />
      </Routes>
      <Footer />
      <CookieConsent
        location="bottom"
        buttonText="I agree"
        cookieName="myAppCookieConsent"
        style={{ background: "#41403E" }}
        buttonStyle={{ background: "#DEAD6F", color: "#41403E", fontSize: "16px" }}
        expires={150}
      >
        This website uses cookies to enhance the user experience.
      </CookieConsent>
    </BrowserRouter>
  )
}

export default App