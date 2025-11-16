import React from 'react'

 const RegisterPage = () => {
    return (
        <div className="min-h-screen w-full relative">
  {/* Rose Gold Whisper Gradient */}
  <div
    className="absolute inset-0 z-0"
    style={{
      background: `linear-gradient(270deg, #FFECB3 0%, #FFE0B2 20%, #FFCDD2 40%, #F8BBD9 60%, #E1BEE7 80%, #D1C4E9 100%)`,
    }}
  />
  {/* Your Content/Components */}
    <div className="register-v2-wrapper relative z-10">
            <div className="register-v2-container">
                <form className="register-v2-form">
                    <h2 className="register-v2-title">Tạo tài khoản</h2>
                    <div className="register-v2-input-group">
                        <i className="fas fa-user register-v2-input-icon" />
                        <input type="text" className="register-v2-input" placeholder="Tên người dùng" required />
                    </div>
                    <div className="register-v2-input-group">
                        <i className="fas fa-envelope register-v2-input-icon" />
                        <input type="email" className="register-v2-input" placeholder="Email" required />
                    </div>
                    <div className="register-v2-input-group">
                        <i className="fas fa-lock register-v2-input-icon" />
                        <input type="password" className="register-v2-input" placeholder="Mật khẩu" id="register-v2-password" required />
                        <i className="fas fa-eye register-v2-password-toggle" id="register-v2-toggle-icon-1" />
                    </div>
                    <div className="register-v2-input-group">
                        <i className="fas fa-lock register-v2-input-icon" />
                        <input type="password" className="register-v2-input" placeholder="Nhập lại mật khẩu" id="register-v2-confirm-password" required />
                        <i className="fas fa-eye register-v2-password-toggle" id="register-v2-toggle-icon-2" />
                    </div>
                    <button type="submit" className="register-v2-button">Đăng Ký</button>
                    <div className="register-v2-switch">
                        <p>Đã có tài khoản? <a href="/Login">Đăng nhập</a></p>
                    </div>
                </form>
            </div>
        </div>

</div>
      
    )
}
export default RegisterPage