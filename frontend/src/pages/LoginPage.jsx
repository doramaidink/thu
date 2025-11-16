import React, { useState } from 'react'

 const LoginPage = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const onSubmit = (e) => {
        e.preventDefault()
        if (!username.trim() || !password) {
            alert('Vui lòng nhập tên người dùng và mật khẩu')
            return
        }
        // Sau khi login thành công (ở đây là giả lập), chuyển sang trang UserInterface
        window.location.hash = '/userinterface'
    }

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
   <div className="login-v2-wrapper relative z-10">
            <div className="login-v2-container">
                <form className="login-v2-form" onSubmit={onSubmit}>
                    <h2 className="login-v2-title">Đăng nhập</h2>
                    <div className="login-v2-input-group">
                        <i className="fas fa-user login-v2-input-icon" />
                        <input value={username} onChange={(e) => setUsername(e.target.value)} type="text" className="login-v2-input" placeholder="Tên người dùng" required />
                    </div>
                    <div className="login-v2-input-group">
                        <i className="fas fa-lock login-v2-input-icon" />
                        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="login-v2-input" placeholder="Mật khẩu" id="login-v2-password" required />
                        <i className="fas fa-eye login-v2-password-toggle" id="login-v2-toggle-icon" />
                    </div>
                    <div className="login-v2-options">
                        <label className="login-v2-remember">
                            <input type="checkbox" /> Nhớ mật khẩu
                        </label>
                        <a href="#" className="login-v2-forgot">Quên mật khẩu?</a>
                    </div>
                    <button type="submit" className="login-v2-button"><a href='/userPage'>Đăng Nhập</a></button>
                    <div className="login-v2-switch">
                        <p>Chưa có tài khoản? <a href=" /register">Đăng ký ngay</a></p>
                    </div>
                </form>
            </div>
        </div>
</div>
       

    )
}
export default LoginPage