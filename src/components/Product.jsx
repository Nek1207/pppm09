import React from 'react'
import star from "../assets/star.svg"
import heart from '../assets/heart.svg'

function Product({ product, addToCart, isInCart, isInFavorite, toggleFavorite }) {
    const { id, img, title, rating, price } = product;

    const handleAddToCart = () => {
        if (!isInCart) {
            addToCart(product)
        }
    }

    const handleToggleFavorite = () => {
        toggleFavorite(product)
    }

    return (
        <article className="product">
            <div className="product-img">
                <img src={`${img}`} alt={title} />
            </div>
            <div className="product-info">
                <div className='product-title'>{title}</div>
                <div className="product-rating">
                    <img src={star} alt="star" /> {rating}
                </div>
                <div className='product-price'>{price}</div>
            </div>
            <div className="product-btns">
                <button
                    className={`btn ${isInCart ? 'btn-added' : ''}`}
                    onClick={handleAddToCart}
                    disabled={isInCart}
                >
                    {isInCart ? '✓ ADDED' : 'ADD TO CART'}
                </button>
                <button
                    className={`btn btn-heart ${isInFavorite ? 'active' : ''}`}
                    onClick={handleToggleFavorite}
                >
                    <img src={heart} alt="heart" />
                </button>
            </div>
        </article>
    )
}

export default Product