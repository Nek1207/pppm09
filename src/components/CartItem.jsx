import React from 'react'
import star from "../assets/star.svg"
import heart from '../assets/heart.svg'

function CartItem({ product, isSelected, onSelect, updateQuantity, isInFavorite, toggleFavorite }) {
    const { id, img, title, rating, price, quantity } = product;

    const handleDecrease = () => {
        if (quantity > 1) {
            updateQuantity(id, quantity - 1)
        }
    }

    const handleIncrease = () => {
        updateQuantity(id, quantity + 1)
    }

    const handleToggleFavorite = () => {
        toggleFavorite(product)
    }

    return (
        <article className="cart-item">
            <div className="cart-item-select">
                <input
                    className="cart-item-checkbox"
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onSelect(id)}
                />
            </div>
            <div className="cart-item-img">
                <img src={`${img}`} alt={title} />
            </div>
            <div className="cart-item-info">
                <div className='cart-item-title'>{title}</div>
                <div className="cart-item-rating">
                    <img src={star} alt="star" /> {rating}
                </div>
                <div className='cart-item-price'>{price}</div>
            </div>
            <div className="cart-item-controls">
                <div className="quantity-controls">
                    <button
                        onClick={handleDecrease}
                        className="btn btn-quantity"
                        disabled={quantity <= 1}
                    >
                        -
                    </button>
                    <div className="quantity">{quantity}</div>
                    <button
                        onClick={handleIncrease}
                        className="btn btn-quantity"
                    >
                        +
                    </button>
                </div>
                <div className="item-actions">
                    <button
                        className={`btn btn-heart ${isInFavorite ? 'active' : ''}`}
                        onClick={handleToggleFavorite}
                    >
                        <img src={heart} alt="heart" />
                    </button>
                </div>
            </div>
        </article>
    )
}

export default CartItem