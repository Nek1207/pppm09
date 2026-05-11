import React from 'react'
import { Link } from 'react-router-dom'
import FavoriteItem from './FavoriteItem.jsx'
import heart from '../assets/heart.svg'

function Favorite({ favoriteItems, clearFavorite, addToCart, cartItems, toggleFavorite }) {

    const isProductInCart = (productId) => {
        if (!cartItems || !Array.isArray(cartItems)) {
            return false;
        }
        return cartItems.some(item => item.id === productId)
    }

    let favoriteContent;

    if (favoriteItems.length === 0) {
        favoriteContent = () => (
            <div className="favorite__empty" style={{ textAlign: 'center' }}>
                <div className="favorite__empty-img">
                    <img src={heart} alt="heart" />
                </div>
                <div className="favorite__empty-text">
                    <div className="favorite__empty-title">The favorite list is empty for now</div>
                    <div className="favorite__empty-subtitle">Check out the main page — we've collected some products that you might like</div>
                </div>
                <Link to="/" className="btn">SHOPPING</Link>
            </div>
        );
    } else {
        favoriteContent = () => (
            <div className="favorite-items">
                {favoriteItems.map((product) => (
                    <FavoriteItem
                        key={product.id}
                        product={product}
                        addToCart={addToCart}
                        isInCart={isProductInCart(product.id)}
                        toggleFavorite={toggleFavorite}
                    />
                ))}
            </div>
        );
    }

    return (
        <section className="favorite">
            <div className="favorite__top">
                <div className='favorite__top-row'>
                    <div className="favorite__top-title">Favorite</div>
                </div>
                <div className="favorite__top-btns">
                    <button
                        className="btn btn-danger"
                        onClick={clearFavorite}
                    >
                        DELETE ALL
                    </button>
                </div>
            </div>
            {favoriteContent()}
        </section>
    )
}

export default Favorite