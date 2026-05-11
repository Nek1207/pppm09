import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CartItem from './CartItem.jsx'
import cart from '../assets/cart.svg'

function Cart({ cartItems, removeFromCart, updateQuantity, clearCart, toggleFavorite, isInFavorite }) {
    const [selectedItems, setSelectedItems] = useState([])

    const selectedProducts = cartItems.filter(item => selectedItems.includes(item.id))
    const selectedTotalPrice = selectedProducts.reduce(
        (sum, item) => sum + parseFloat(item.price.slice(1)) * item.quantity,
        0
    )
    const selectedTotalQuantity = selectedProducts.reduce(
        (sum, item) => sum + item.quantity,
        0
    )

    const handleSelectItem = (productId) => {
        setSelectedItems(prev =>
            prev.includes(productId)
                ? prev.filter(id => id !== productId)
                : [...prev, productId]
        )
    }

    const handleDeleteSelected = () => {
        selectedItems.forEach(id => removeFromCart(id))
        setSelectedItems([])
    }

    const handleBuyNow = () => {
        alert(`Заказ оформлен!`)
    }

    let cartContent;

    if (cartItems.length === 0) {
        cartContent = () => (
            <div className="cart__empty" style={{ textAlign: 'center' }}>
                <div className="cart__empty-img">
                    <img src={cart} alt="cart" />
                </div>
                <div className="cart__empty-text">
                    <div className="cart__empty-title">The shopping cart is empty for now</div>
                    <div className="cart__empty-subtitle">Check out the main page — we've collected some products that you might like</div>
                </div>
                <Link to="/" className="btn">SHOPPING</Link>
            </div>
        )
    } else {
        cartContent = () => (
            <>
                <div className="cart-items">
                    {cartItems.map((product) => (
                        <CartItem
                            key={product.id}
                            product={product}
                            isSelected={selectedItems.includes(product.id)}
                            onSelect={handleSelectItem}
                            updateQuantity={updateQuantity}
                            removeFromCart={removeFromCart}
                            isInFavorite={isInFavorite(product.id)}
                            toggleFavorite={toggleFavorite}
                        />
                    ))}
                </div>
                <div className="cart__summary">
                    <div className="cart__summary-row">
                        <div className="cart__summary-title">Total {selectedTotalQuantity} products <span className='cart__summary-cost'>${selectedTotalPrice.toFixed(2)}</span></div>
                    </div>
                    <button
                        className="btn"
                        onClick={handleBuyNow}
                    >
                        PLACE AN ORDER
                    </button>
                </div>
            </>
        )
    }

    return (
        <section className="cart">
            <div className="cart__top">
                <div className='cart__top-row'>
                    <div className="cart__top-title">Cart</div>
                </div>
                <div className="cart__top-btns">
                    <button
                        className="btn"
                        onClick={handleDeleteSelected}
                        disabled={selectedItems.length === 0}
                    >
                        DELETE SELECTED ONES ({selectedItems.length})
                    </button>
                    <button
                        className="btn"
                        onClick={clearCart}
                    >
                        DELETE ALL PRODUCTS
                    </button>
                </div>
            </div>
            {cartContent()}

        </section>
    )
}

export default Cart