import React, { useState } from 'react'
import data from "./data.js"
import Product from './Product.jsx'
import SearchBar from './SearchBar.jsx'

function Products({ addToCart, filterText, cartItems, toggleFavorite, isInFavorite }) {
    const [inStockOnly, setInStockOnly] = useState(false);
    const [showDog, setShowDog] = useState(true);
    const [showCat, setShowCat] = useState(true);
    const [showBird, setShowBird] = useState(true);

    const isProductInCart = (productId) => {
        if (!cartItems || !Array.isArray(cartItems)) {
            return false;
        }
        return cartItems.some(item => item.id === productId)
    }

    const filtered = data.filter((product) => {
        const matchText = product.title
            .toLowerCase()
            .includes(filterText.toLowerCase());

        const matchStock = !inStockOnly || product.stocked;

        const matchCategory =
            (!showDog && !showCat && !showBird) ||
            (product.category === "dog" && showDog) ||
            (product.category === "cat" && showCat) ||
            (product.category === "bird" && showBird);

        return matchText && matchStock && matchCategory;
    });

    const products = filtered.map((product) => {
        return (
            <Product
                key={product.id}
                product={product}
                addToCart={addToCart}
                isInCart={isProductInCart(product.id)}
                isInFavorite={isInFavorite(product.id)}
                toggleFavorite={toggleFavorite}
            />
        )
    })

    return (
        <section className="products">
            <div className="products__top">
                <div className='products__top-row'>
                    <div className="products__top-title">Products</div>
                    <SearchBar
                        inStockOnly={inStockOnly}
                        setInStockOnly={setInStockOnly}
                        showDog={showDog}
                        setShowDog={setShowDog}
                        showCat={showCat}
                        setShowCat={setShowCat}
                        showBird={showBird}
                        setShowBird={setShowBird}
                    />
                </div>
                <button className="btn" onClick={() => {
                    setShowDog(true);
                    setShowCat(true);
                    setShowBird(true);
                    setInStockOnly(false);
                }}>SHOW ALL →</button>
            </div>
            <div className="products__catalog">
                {products}
            </div>
        </section>
    )
}

export default Products