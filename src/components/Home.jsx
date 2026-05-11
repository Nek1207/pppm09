import React from 'react'
import Gallery from './../components/Gallery'
import Offer from './../components/Offer'
import Products from './../components/Products'
import Hero from './../components/Hero'

function Home({ addToCart, filterText, cartItems, toggleFavorite, isInFavorite }) {
  return (
    <>
      <Hero />
      <Products
        addToCart={addToCart}
        filterText={filterText}
        cartItems={cartItems}
        toggleFavorite={toggleFavorite}
        isInFavorite={isInFavorite}
      />
      <Offer />
      <Gallery />
    </>
  )
}

export default Home