import React from 'react'

const Trangchu = () => {
    return (
        <div>
            <main className="container">
                <section className="banner">
                    <img src="img/DaoHouseDaNang/DaoHouseDaNang-1.jpg" alt="Nhà Bếp Xưa" className="banner-image" />
                    <div className="banner-content">
                        <h3>Nhà Bếp Xưa - Chuỗi nhà hàng tại Đà Nẵng</h3>
                        <p>Là chuỗi nhà hàng nổi tiếng tại Đà Nẵng với những món ăn đậm chất...</p>
                        <button className="btn-primary"><a href='/Userintroduction'>Xem Ngay</a></button>
                    </div>
                </section>
                <section className="location-section">
                    <div className="section-header">
                        <h2>Đang hot tại Đà Nẵng</h2>
                        <a href="#" className="see-more">Xem thêm &gt;</a>
                    </div>
                    <p className="section-description">Dưới đây là một số chỗ được nhiều người tin tưởng, đánh giá tốt và được đặt chỗ nhiều nhất tại Đà Nẵng</p>
                    <div className="listing-grid">
                        <div className="listing-card">
                            <img src="img/DaoHouseDaNang/DaoHouseDaNang-2.jpg" alt="Eclipse Sky Bar" />
                            <div className="card-content">
                                <h4>Eclipse Sky Bar</h4>
                                <p className="address">Khách sạn Hoàng Mỹ - 150...</p>
                                <span className="discount">Giảm tới 3%</span>
                                <button className="price">Đặt chỗ</button>
                            </div>
                        </div>
                        <div className="listing-card">
                            <img src="img/DaoHouseDaNang/DaoHouseDaNang-3.jpg" alt="La Maison Deli" />
                            <div className="card-content">
                                <h4>La Maison Deli</h4>
                                <p className="address">222 Nguyễn Văn Linh</p>
                                <span className="discount">Giảm tới 8%</span>
                                <button className="price">Đặt chỗ</button>
                            </div>
                        </div>
                        <div className="listing-card">
                            <img src="img/DaoHouseDaNang/DaoHouseDaNang.jpg" alt="Homestay 1986" />
                            <div className="card-content">
                                <h4>Homestay 1986</h4>
                                <p className="address">235 Trường Sơn</p>
                                <span className="discount">Giảm tới 10%</span>
                                <button className="price">Đặt chỗ</button>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="location-section">
                    <div className="section-header">
                        <h2>Đang hot tại TP. Hồ Chí Minh</h2>
                        <a href="#" className="see-more">Xem thêm &gt;</a>
                    </div>
                    <p className="section-description">Dưới đây là một số chỗ được nhiều người tin tưởng, đánh giá tốt và được đặt chỗ nhiều nhất tại Thành Phố Hồ Chí Minh</p>
                    <div className="listing-grid">
                        <div className="listing-card">
                            <img src="img/DingDoongRestaurant/DingDoongRestaurant-1.jpg" alt="Eclipse Sky Bar" />
                            <div className="card-content">
                                <h4>Eclipse Sky Bar</h4>
                                <p className="address">Khách sạn Hoàng Mỹ - 150...</p>
                                <span className="discount">Giảm tới 3%</span>
                                <button className="price">Đặt chỗ</button>
                            </div>
                        </div>
                        <div className="listing-card">
                            <img src="img/DingDoongRestaurant/DingDoongRestaurant-2.jpg" alt="Eclipse Sky Bar" />
                            <div className="card-content">
                                <h4>Eclipse Sky Bar</h4>
                                <p className="address">Mỹ An</p>
                                <span className="discount">Giảm tới 3%</span>
                                <button className="price">Đặt chỗ</button>
                            </div>
                        </div>
                        <div className="listing-card">
                            <img src="img/DingDoongRestaurant/DingDoongRestaurant-3.jpg" alt="Eclipse Sky Bar" />
                            <div className="card-content">
                                <h4>Eclipse Sky Bar</h4>
                                <p className="address">Mỹ An</p>
                                <span className="discount">Giảm tới 3%</span>
                                <button className="price">Đặt chỗ</button>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="location-section">
                    <div className="section-header">
                        <h2>Đang hot tại Hà Nội</h2>
                        <a href="#" className="see-more">Xem thêm &gt;</a>
                    </div>
                    <p className="section-description">Dưới đây là một số chỗ được nhiều người tin tưởng, đánh giá tốt và được đặt chỗ nhiều nhất tại Thành Phố Hà Nội</p>
                    <div className="listing-grid">
                        <div className="listing-card">
                            <img src="img/DingDoongRestaurant/DingDoongRestaurant-4.jpg" alt="Eclipse Sky Bar" />
                            <div className="card-content">
                                <h4>Eclipse Sky Bar</h4>
                                <p className="address">Khách sạn Hoàng Mỹ - 150...</p>
                                <span className="discount">Giảm tới 3%</span>
                                <button className="price">Đặt chỗ</button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>

    )
}

export default Trangchu