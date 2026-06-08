import { useState } from "react"

const stats = [
  { icon: "👧", label: "Tổng Học Sinh", value: "512", change: "+12 tháng này", color: "from-emerald-400 to-teal-500" },
  { icon: "👩‍🏫", label: "Giáo Viên", value: "48", change: "+2 tháng này", color: "from-blue-400 to-violet-500" },
  { icon: "💰", label: "Học Phí Thu", value: "3.2 tỷ", change: "Tháng 5/2026", color: "from-orange-400 to-pink-500" },
  { icon: "📝", label: "Đăng Ký Mới", value: "24", change: "Chờ xét duyệt", color: "from-yellow-400 to-orange-500" },
]

const recentStudents = [
  { name: "Nguyễn Bảo Châu", class: "Lớp Chồi A", date: "10/05/2026", status: "active" },
  { name: "Trần Minh Khôi", class: "Lớp Mầm B", date: "09/05/2026", status: "active" },
  { name: "Lê Thu Hà", class: "Lớp Lá A", date: "08/05/2026", status: "pending" },
  { name: "Phạm Gia Bảo", class: "Lớp Nhà Trẻ", date: "07/05/2026", status: "active" },
  { name: "Hoàng Anh Thư", class: "Lớp Chồi B", date: "06/05/2026", status: "pending" },
]

function Admin() {
  const [tab, setTab] = useState("dashboard")

  return (
    <div className="page-wrapper min-h-screen bg-[#F5F7F5]">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-[#2D3A2E]">🌟 Quản Trị Hệ Thống</h1>
            <p className="text-[#5A6E5B]">New Hope — Bảng Điều Khiển</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#7FB77E] to-[#4E8B5F] flex items-center justify-center text-white text-lg shadow">
              👩‍💼
            </div>
            <div>
              <p className="font-bold text-[#2D3A2E] text-sm">Admin</p>
              <p className="text-[#5A6E5B] text-xs">Hiệu Trưởng</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white rounded-2xl p-2 shadow-sm w-fit">
          {["dashboard", "students", "teachers", "finance"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                tab === t
                  ? "bg-gradient-to-r from-[#4E8B5F] to-[#7FB77E] text-white shadow"
                  : "text-[#5A6E5B] hover:text-[#4E8B5F]"
              }`}
            >
              {{ dashboard: "📊 Tổng Quan", students: "👧 Học Sinh", teachers: "👩‍🏫 Giáo Viên", finance: "💰 Tài Chính" }[t]}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map((s, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl mb-4 shadow`}>
                {s.icon}
              </div>
              <p className="text-[#5A6E5B] text-sm mb-1">{s.label}</p>
              <p className="text-3xl font-black text-[#2D3A2E] mb-1">{s.value}</p>
              <p className="text-[#7FB77E] text-xs font-semibold">{s.change}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#E8F5E3] flex items-center justify-between">
            <h2 className="font-black text-[#2D3A2E] text-xl">Học Sinh Mới Đăng Ký</h2>
            <button className="text-sm text-[#4E8B5F] font-semibold hover:underline">Xem tất cả →</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F0FAF0] text-[#4E8B5F] text-sm font-bold">
                  <th className="text-left px-6 py-4">Họ Tên</th>
                  <th className="text-left px-6 py-4">Lớp</th>
                  <th className="text-left px-6 py-4">Ngày Đăng Ký</th>
                  <th className="text-left px-6 py-4">Trạng Thái</th>
                  <th className="text-left px-6 py-4">Hành Động</th>
                </tr>
              </thead>
              <tbody>
                {recentStudents.map((s, i) => (
                  <tr key={i} className="border-t border-[#F0FAF0] hover:bg-[#FDFAF5] transition-colors duration-200">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#E8F5E3] flex items-center justify-center text-lg">
                          👧
                        </div>
                        <span className="font-semibold text-[#2D3A2E]">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[#5A6E5B]">{s.class}</td>
                    <td className="px-6 py-4 text-[#5A6E5B]">{s.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        s.status === "active"
                          ? "bg-[#E8F5E3] text-[#4E8B5F]"
                          : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {s.status === "active" ? "✅ Đã Duyệt" : "⏳ Chờ Duyệt"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="text-xs bg-[#E8F5E3] text-[#4E8B5F] px-3 py-1.5 rounded-xl font-semibold hover:bg-[#7FB77E] hover:text-white transition-all duration-200">
                          Xem
                        </button>
                        <button className="text-xs bg-[#F5F7F5] text-[#5A6E5B] px-3 py-1.5 rounded-xl font-semibold hover:bg-red-100 hover:text-red-600 transition-all duration-200">
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Admin