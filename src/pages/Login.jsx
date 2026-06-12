import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import "../styles/login.css"; // Đảm bảo đường dẫn này đúng với nơi bạn lưu file login.css

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        alert("❌ Đăng nhập thất bại: " + error.message);
        return;
      }

      // Sử dụng navigate giúp chuyển trang SPA mượt mà, giữ trạng thái ứng dụng
      navigate("/admin");
    } catch (err) {
      console.error(err);
      alert("❌ Đã xảy ra lỗi hệ thống khi đăng nhập!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-fixed-wrapper">
      <div className="login-container">
        <div className="login-header">
          <h2>🔒 Admin Login</h2>
          <p>Hệ thống quản trị nội dung New Hope</p>
        </div>

        <form onSubmit={handleLogin}>
          {/* Ô NHẬP EMAIL */}
          <div className="login-form-group">
            <label>📧 Email quản trị</label>
            <input
              type="email"
              className="login-form-input"
              placeholder="Nhập email của bạn..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {/* Ô NHẬP MẬT KHẨU */}
          <div className="login-form-group">
            <label>🔑 Mật khẩu</label>
            <input
              type="password"
              className="login-form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {/* NÚT ĐĂNG NHẬP */}
          <button 
            type="submit" 
            className="btn-login-submit" 
            disabled={loading}
          >
            {loading ? "⏳ Đang xác thực..." : "Đăng Nhập Hệ Thống"}
          </button>
        </form>

        <p className="login-footer-text">© 2026 New Hope Kindergarten. All rights reserved.</p>
      </div>
    </div>
  );
}