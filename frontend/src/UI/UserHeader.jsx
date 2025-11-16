import React, { useState, useRef, useEffect } from 'react'

const UserHeader = () => {
     
    const [passwordVisible, setPasswordVisible] = useState(false)
    const [isChatOpen, setChatOpen] = useState(false)
    const [notifOpen, setNotifOpen] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [isAccountModalOpen, setAccountModalOpen] = useState(false)
    const notifRef = useRef(null)
    const bellRef = useRef(null)
    const menuRef = useRef(null)
    const menuButtonRef = useRef(null)

    const toggleNotif = () => setNotifOpen(v => !v)
    const closeNotif = () => setNotifOpen(false)
    const toggleMenu = () => setMenuOpen(v => !v)
    const closeMenu = () => setMenuOpen(false)

    useEffect(() => {
        const onDocClick = (e) => {
            const target = e.target
            if (notifOpen) {
                if (notifRef.current && !notifRef.current.contains(target) && bellRef.current && !bellRef.current.contains(target)) {
                    closeNotif()
                }
            }
            if (menuOpen) {
                if (menuRef.current && !menuRef.current.contains(target) && menuButtonRef.current && !menuButtonRef.current.contains(target)) {
                    closeMenu()
                }
            }
        }

        const onKey = (e) => {
            if (e.key === 'Escape') {
                if (notifOpen) closeNotif()
                if (menuOpen) closeMenu()
            }
        }

        document.addEventListener('mousedown', onDocClick)
        window.addEventListener('keydown', onKey)
        return () => {
            document.removeEventListener('mousedown', onDocClick)
            window.removeEventListener('keydown', onKey)
        }
    }, [notifOpen, menuOpen])

    return (
        <>
            <header className="navbar">
                <div id="menu-button" className={`menu-button ${menuOpen ? 'open' : ''}`} ref={menuButtonRef} onClick={toggleMenu}>
                    <span />
                    <span />
                    <span />
                </div>
                <div className="search-container">
                    <i className="fas fa-search" />
                    <input type="text" placeholder="Search" />
                </div>
                <div className="user-actions">
                    <a
                        href="#"
                        className="action-icon"
                        id="notification-bell"
                        ref={bellRef}
                        role="button"
                        tabIndex={0}
                        aria-haspopup="true"
                        aria-expanded={notifOpen}
                        onClick={(e) => { e.preventDefault(); toggleNotif() }}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleNotif() } }}
                    >
                        <i className="fas fa-bell" />
                    </a>
                    <div ref={notifRef} className={`notification-panel ${notifOpen ? 'visible' : ''}`} id="notification-panel">
                        <h3>Thông Báo</h3>
                        <h4>Mới</h4>
                        <ul className="notification-list">
                            <li>
                                <a href="#" className="notification-item">
                                    <img src="/img/DingDoongRestaurant/DingDoongRestaurant-2.jpg" alt="icon" className="item-icon" />
                                    <div className="item-content">
                                        <span>Bạn đã đặt bàn thành công</span>
                                        <small>5 phút trước</small>
                                    </div>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="notification-item">
                                    <img src=" /img/DingDoongRestaurant/DingDoongRestaurant-2.jpg 
                                       " alt="icon" className="item-icon" />
                                    <div className="item-content">
                                        <span>Bạn đã đặt phòng thành công</span>
                                        <small>1 giờ trước</small>
                                    </div>
                                </a>
                            </li>
                        </ul>
                        <h4>Trước đó</h4>
                        <ul className="notification-list">
                            <li>
                                <a href="#" className="notification-item">
                                    <div className="item-icon icon-blue">
                                        <i className="fas fa-credit-card" />
                                    </div>
                                    <div className="item-content">
                                        <span>Bạn đã thanh toán thành công</span>
                                        <small>1 ngày trước</small>
                                    </div>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="notification-item">
                                    <div className="item-icon icon-green">
                                        <i className="fas fa-clock" />
                                    </div>
                                    <div className="item-content">
                                        <span>Sắp đến giờ đặt chỗ</span>
                                        <small>2 ngày trước</small>
                                    </div>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <a href="#" className="user-profile-name" onClick={(e) => { e.preventDefault(); setAccountModalOpen(true); }}>
                        Quốc Thạnh
                    </a>
                    <a href="#" className="user-profile-action">
                        <i className="fas fa-arrow-right" />
                    </a>
                </div>
            </header>
            <nav id="side-menu" ref={menuRef} className={`side-menu ${menuOpen ? 'visible' : ''}`}>
                <div className="side-menu-header">
                    <h4>just</h4>
                </div>
                <a href="#">Home</a>
                <a href="#">Homestay</a>
                <a href="#">Restaurant</a>
                <a href="#">Bar</a>
                <a href="#">Lịch sử đặt chỗ</a>
                <a href="#">Hóa đơn</a>

            </nav>
            <div id="modal-overlay" className={`modal-overlay ${isAccountModalOpen ? 'visible' : ''}`} onClick={() => setAccountModalOpen(false)} />
            <div id="account-modal" className={`account-modal ${isAccountModalOpen ? 'visible' : ''}`}>
                <div className="account-modal-header">
                    <h2>Quản lý tài khoản</h2>
                    <button id="close-account-btn" className="account-modal-close" onClick={() => setAccountModalOpen(false)}>×</button>
                </div>
                <div className="account-modal-body">
                    <div className="account-modal-field">
                        <label>Tên người dùng:</label>
                        <span className="account-modal-value">Quốc Thạnh</span>
                    </div>
                    <div className="account-modal-field">
                        <label>Đổi mật khẩu:</label>
                        <input
                            type={passwordVisible ? "text" : "password"}
                            id="account-password"
                            placeholder="Nhập mật khẩu mới"
                        />
                        <i
                            className="fas fa-eye account-modal-eye"
                            id="account-toggle-eye"
                            onClick={() => setPasswordVisible(!passwordVisible)}
                            style={{ cursor: "pointer" }}
                        />
                    </div>
                </div>
                <div className="account-modal-footer">
                    <button className="account-modal-save">Lưu</button>
                </div>
            </div>
        </>

    )
}

export default UserHeader
