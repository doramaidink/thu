import React, { useState } from 'react'
import UserHeader from '../UI/UserHeader';
import Footer from '../UI/Foote';

const UserIntroduction = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div>
             <UserHeader />
            <div id="overlay" className={`overlay ${menuOpen ? 'visible' : ''}`} onClick={() => setMenuOpen(false)} />
            <main className="container">
                <div className="detail-page-container">
                    <div className="detail-main-content">
                        <section className="image-gallery">
                             
                            <img src="/img/DingDoongRestaurant/DingDoongRestaurant-3.jpg" alt="Quán Ăn Ăn" className="main-image" />

                        </section>
                        <section className="detail-section">
                            <h2 className="detail-title">Tóm lược</h2>
                            <p>Ăn Ăn là nhà hàng ẩm thực việt nam, với sự kết hợp hoàn hảo giữa đồ ăn truyền thống và không gian hiện đại của quán giúp khách hàng có cảm giác thoải mái, thư giãn để thưởng thức các món ăn đậm chất Việt Nam</p>
                            <p>Quán nằm ngay địa điểm đắc địa tại Đà Nẵng giúp khách hàng có thể tìm thấy dễ dàng, giúp Khách hàng có thể tiện đường tham quan các danh lam của Đà Nẵng như Cầu Rồng, Biển Mỹ Khê,..</p>
                            <div className="info-block">
                                <strong>Bạn có thể ghé đến để trải nghiệm tại:</strong>
                                <p>Mở cửa: 22:00 || 00:00 - 22:00</p>
                                <p>Địa chỉ: 184 Trần Bạch Đằng, Phường Mỹ An, Quận Ngũ Hành Sơn, Đà Nẵng, Đà Nẵng 50000 Việt Nam.</p>
                                <p>Hotline: +84 93 119 93 41</p>
                            </div>
                        </section>
                        <section className="detail-section">
                            <h2 className="detail-title">Đánh giá  </h2>
                            <div className="review-form">
                                <img src="/img/DingDoongRestaurant/DingDoongRestaurant-3.jpg" alt="Avatar" className="user-avatar-small" />
                                <div className="review-input-area">
                                    <textarea placeholder="Viết đánh giá" defaultValue={""} />
                                    <i className="fas fa-image image-upload-icon" />
                                    <div className="review-buttons">
                                        <button className="btn-secondary">Hủy</button>
                                        <button className="btn-primary">Gửi</button>
                                    </div>
                                </div>
                            </div>
                            <div className="review-list">
                                <div className="review-item">
                                    <img src="/img/DingDoongRestaurant/DingDoongRestaurant-3.jpg" alt="Avatar" className="user-avatar-small" />
                                    <div className="review-content">
                                        <span  className="review-author">Quốc Thanh</span>
                                        <span className="review-date">22/08/2025</span>
                                        <p className="review-text">Hài lòng.Nhân viên thân thiện, đồ ăn ngon không gian quán yên tĩnh nhẹ nhàng. Sẽ quay lại lần nữa</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                    <div className="detail-sidebar">
                        <div className="booking-box">
                            <div className="booking-header">
                                <img src="/img/DingDoongRestaurant/DingDoongRestaurant-3.jpg" alt="Logo Ăn Ăn" className="restaurant-logo" />
                                <h3>Ăn Ăn</h3>
                            </div>
                            <p>Nhà hàng ẩm thực Việt Nam | Sự kết hợp hoàn hảo giữa truyền thống và hiện đại của Việt Nam, tạo nên không gian thoải mái để thư giãn và thưởng thức</p>
                            <button className="btn-book-now">Đặt chỗ ngay</button>
                        </div>
                        <div className="hours-box">
                            <h4>Giờ mở cửa:</h4>
                            <ul>
                                <li><span>Chủ Nhật</span> <span>00:00 – 22:00</span></li>
                                <li><span>Thứ Hai</span> <span>Đóng cửa</span></li>
                                <li><span>Thứ Ba</span> <span>00:00 – 22:00</span></li>
                                <li><span>Thứ Tư</span> <span>00:00 – 22:00</span></li>
                                <li><span>Thứ Năm</span> <span>00:00 – 22:00</span></li>
                                <li><span>Thứ Sáu</span> <span>00:00 – 22:00</span></li>
                                <li><span>Thứ Bảy</span> <span>00:00 – 22:00</span></li>
                            </ul>
                        </div>
                        <a href="#" className="create-review-link">Tạo đánh giá</a>
                    </div>
                </div>
            </main>
             <Footer/>
             
             
        </div>

    )
}
export default UserIntroduction