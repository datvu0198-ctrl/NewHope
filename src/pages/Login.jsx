import { useState } from "react"
import { Link } from "react-router-dom"

function Login() {
  const [form, setForm] = useState({ email: "", password: "" })
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }

  return (
    <div className="page-wrapper min-h-screen bg-gradient-to-br from-[#F0FAF0] via-[#FDFAF5] to-[#E8F5E3] flex items-center justify-center px-6 overflow-hidden">

      {/* Blobs */}
      <div className="fixed top-20 left-10 w-64 h-64 bg-[#7FB77E]/20 rounded-full blur-3xl animate-blob" />
      <div className="fixed bottom-20 right-10 w-56 h-56 bg-[#A4D0A4]/20 rounded-full blur-3xl animate-blob delay-300" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#4E8B5F]/10 rounded-full blur-3xl animate-blob delay-500" />

      <div className="relative w-full max-w-md">

        {/* Card */}
        <div className="glass rounded-3xl p-8 shadow-[0_20px_80px_rgba(78,139,95,0.2)]">

          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[#7FB77E] to-[#4E8B5F] flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg">
              🌟
            </div>
            <h1 className="text-2xl font-black text-[#2D3A2E]">Đăng Nhập</h1>
            <p className="text-[#5A6E5B] text-sm mt-1">Cổng thông tin New Hope</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-[#3A4D39] mb-2">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="email@gmail.com"
                className="w-full px-5 py-3.5 rounded-2xl border-2 border-[#E8F5E3] bg-white/70 text-[#2D3A2E] font-medium placeholder-[#A4D0A4] focus:outline-none focus:border-[#7FB77E] transition-colors duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#3A4D39] mb-2">Mật Khẩu</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full px-5 py-3.5 rounded-2xl border-2 border-[#E8F5E3] bg-white/70 text-[#2D3A2E] font-medium placeholder-[#A4D0A4] focus:outline-none focus:border-[#7FB77E] transition-colors duration-200"
              />
            </div>

            <div className="flex justify-end">
              <button className="text-sm text-[#4E8B5F] font-semibold hover:underline">
                Quên mật khẩu?
              </button>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#4E8B5F] to-[#7FB77E] text-white py-4 rounded-2xl font-bold text-lg shadow-[0_6px_30px_rgba(127,183,126,0.5)] hover:shadow-[0_8px_40px_rgba(127,183,126,0.7)] hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:scale-100"
            >
              {loading ? "Đang đăng nhập..." : "🔑 Đăng Nhập"}
            </button>
          </div>

          <div className="mt-6 text-center text-sm text-[#5A6E5B]">
            Chưa có tài khoản?{" "}
            <Link to="/contact" className="text-[#4E8B5F] font-bold hover:underline">
              Liên hệ nhà trường
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-[#5A6E5B] mt-6">
          © 2026 New Hope. All Rights Reserved.
        </p>
      </div>
    </div>
  )
}

export default Login