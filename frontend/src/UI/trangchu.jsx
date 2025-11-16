import React, { useState, useEffect } from 'react';

const Trangchu = ({ data }) => {
    const { doanhnghiep,doanhnghiepDN, doanhnghiepHCM, doanhnghiepHN } = data;
     const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % doanhnghiep.length);
    };

    const prevSlide = () => {
        setCurrent((prev) =>
            prev === 0 ? doanhnghiep.length - 1 : prev - 1
        );
    };

    // --- Tự động chạy mỗi 4s ---
    useEffect(() => {
        const timer = setInterval(nextSlide, 4000);
        return () => clearInterval(timer);
    }, [doanhnghiep.length]);

    return (
    <div>
        <main className="container">
             <section className="banner-slider">
                <div className="slider-container">

                    {doanhnghiep.map((item, index) => (
                    <div
                        key={item._id}
                        className={`slider-item ${index === current ? "active" : ""}`}
                    >
                        
                        {/* Ảnh bên trái */}
                        <div className="slider-image">
                        <img src={item.image} alt={item.tenDoanhnghiep} />
                        </div>

                        {/* Nội dung bên phải */}
                        <div className="slider-info">
                        <h3>{item.tenDoanhNghiep}</h3>
                        <p>{item.moTa}</p>

                        <button className="xem-ngay-btn">
                            <a href="/Userintroduction">Xem Ngay</a>
                        </button>
                        </div>

                    </div>
                    ))}

                </div>

                {/* Nút chuyển slider */}
                <button className="btn-prev" onClick={prevSlide}>❮</button>
                <button className="btn-next" onClick={nextSlide}>❯</button>
                </section>

                <section className="location-section">
                    <div className="section-header">
                        <h2>Đang hot tại Đà Nẵng</h2>
                        <a href="#" className="see-more">Xem thêm &gt;</a>
                    </div>
                    <p className="section-description">Dưới đây là một số chỗ được nhiều người tin tưởng, đánh giá tốt và được đặt chỗ nhiều nhất tại Đà Nẵng</p>
                    <div className="listing-grid">
                        {doanhnghiepDN.map(item=>(
                        <div key={item._id} className="listing-card">
                            <img src={item.image} alt="Eclipse Sky Bar" />
                            <div className="card-content">
                                <h4>{item.tenDoanhNghiep}</h4>
                                <p className="address">{item.diaChi}</p>
                                <span className="discount">Giảm giá tới:{item.sale}%</span>
                                <button className="price">Đặt chỗ</button>
                            </div>
                        </div>
                        ))}
                    </div>
                </section>
                <section className="location-section">
                    <div className="section-header">
                        <h2>Đang hot tại TP. Hồ Chí Minh</h2>
                        <a href="#" className="see-more">Xem thêm &gt;</a>
                    </div>
                    <p className="section-description">Dưới đây là một số chỗ được nhiều người tin tưởng, đánh giá tốt và được đặt chỗ nhiều nhất tại Thành Phố Hồ Chí Minh</p>
                    <div className="listing-grid">
                        {doanhnghiepHCM.map(item=>(
                        <div key={item._id} className="listing-card">
                            <img src={item.image} alt="Eclipse Sky Bar" />
                            <div className="card-content">
                                <h4>{item.tenDoanhNghiep}</h4>
                                <p className="address">{item.diaChi}</p>
                                <span className="discount">Giảm giá tới:{item.sale}%</span>
                                <button className="price">Đặt chỗ</button>
                            </div>
                        </div>
                        ))}
                    </div>
                </section>
                <section className="location-section">
                    <div className="section-header">
                        <h2>Đang hot tại Hà Nội</h2>
                        <a href="#" className="see-more">Xem thêm &gt;</a>
                    </div>
                    <p className="section-description">Dưới đây là một số chỗ được nhiều người tin tưởng, đánh giá tốt và được đặt chỗ nhiều nhất tại Thành Phố Hà Nội</p>
                    <div className="listing-grid">
                         {doanhnghiepHN.map(item=>(
                        <div key={item._id} className="listing-card">
                            <img src={item.image} alt="Eclipse Sky Bar" />
                            <div className="card-content">
                                <h4>{item.tenDoanhNghiep}</h4>
                                <p className="address">{item.diaChi}</p>
                                <span className="discount">Giảm giá tới:{item.sale}%</span>
                                <button className="price">Đặt chỗ</button>
                            </div>
                        </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>

    )
}

export default Trangchu