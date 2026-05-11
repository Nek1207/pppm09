import React from 'react'
import heart from "../assets/heart.svg"
import star from "../assets/star.svg"

function FavoriteItem({ product, addToCart, isInCart, toggleFavorite }) {
    const { id, img, title, rating, price } = product;

    const handleAddToCart = () => {
        if (!isInCart) {
            addToCart(product)
        }
    }
    return (
        <article className="favorite-item">
            <div className="favorite-item-heart">
                <button
                    className={'btn btn-heart'}
                    onClick={() => toggleFavorite(product)}
                >
                    <img src={heart} alt="heart" />
                </button>
            </div>
            <div className="favorite-item-img">
                <img src={`${img}`} alt={title} />
            </div>
            <div className="favorite-item-info">
                <div className='favorite-item-title'>{title}</div>
                <div className="favorite-item-rating">
                    <img src={star} alt="star" /> {rating}
                </div>
                <div className='favorite-item-price'>{price}</div>
            </div>
            <div className="favorite-item-controls">
                <button
                    className={`btn ${isInCart ? 'btn-added' : ''}`}
                    onClick={() => handleAddToCart(product)}
                    disabled={isInCart}
                >
                    {isInCart ? '✓ ADDED' : 'ADD TO CART'}
                </button>
            </div>
        </article>
    )
}

export default FavoriteItem