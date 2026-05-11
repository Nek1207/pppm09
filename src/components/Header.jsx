import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import loupe from '../assets/loupe.svg'
import account from '../assets/account.svg'
import heart from '../assets/heart.svg'
import cart from '../assets/cart.svg'

function Header({
    count,
    filterText,
    setFilterText
}) {
    return (
        <header className="header">
            <div className="header__top">
                <div className='l-side'>
                <div className="header__logo"><img src={logo} alt="logo" /></div>
                <div className="header__search">
                    <input
                        type="text"
                        placeholder='Search for more than 10,000 products'
                        value={filterText}
                        onChange={(e) => setFilterText(e.target.value)}
                    />
                    <img src={loupe} alt="loupe" />
                </div></div>
                <div className="r-side">
                <div className="header__phone"><span>Phone</span><br />+980-34984089</div>
                <div className="header__email"><span>Email</span><br />waggy@gmail.com</div></div>
            </div>
            <div className="header__bottom">
                <div className="header__nav">
                    <Link to="/" className='header__nav-item header__nav-item--active'>Home</Link>
                    <Link to="/" className='header__nav-item'>Page</Link>
                    <Link to="/" className='header__nav-item'>Shop</Link>
                    <Link to="/" className='header__nav-item'>Blog</Link>
                    <Link to="/" className='header__nav-item'>Contact</Link>
                    <Link to="/" className='header__nav-item'>Offers</Link>
                </div>
                <div className="header__link">
                    <Link to="/" className='header__link-item'><img src={account} alt="account" /></Link>
                    <Link to="/favorite" className='header__link-item'><img src={heart} alt="heart" /></Link>
                    <Link to="/cart" className='header__link-item' id='cart'><img src={cart} alt="cart" /><span>{count}</span></Link>
                </div>
            </div>
        </header>
    )
}

export default Header