import React, { useState } from 'react'

const Header = () => {
    const [open, setOpen] = useState(false)
    const toggleMenu = () => setOpen(prev => !prev)
    const closeMenu = () => setOpen(false)

    return (
        <div>
            <header className="navbar">
                <div
                    id="menu-button"
                    className={`menu-button ${open ? 'open' : ''}`}
                    onClick={toggleMenu}
                    role="button"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleMenu() }}
                >
                    <span />
                    <span />
                    <span />
                </div>
                <div className="search-container">
                    <i className="fas fa-search" />
                    <input type="text" placeholder="Search" />
                </div>
                <div className="logo-container">
                    <a className="Logo" href="#">Just</a>
                </div>
            </header>
            <nav id="side-menu" className={`side-menu ${open ? 'visible' : ''}`}>
                <div className="side-menu-header">
                    <h4>just</h4>
                </div>
                <a href="#">Home</a>
                <a href="#">Homestay</a>
                <a href="#">Restaurant</a>
                <a href="#">Bar</a>
                <a href="/register">Đăng Ký</a>
                <a href="/Login">Đăng Nhập</a>
            </nav>
            <div id="overlay" className={`overlay ${open ? 'visible' : ''}`} onClick={closeMenu} />
        </div>

    )
}

export default Header
