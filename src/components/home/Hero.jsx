import "../../styles/hero.css";

// 1. Nhận dữ liệu heroData được truyền từ trang cha Home.jsx xuống
export default function Hero({ heroData }) {
  
  // 2. Nếu chưa tải xong dữ liệu từ Supabase, giữ nguyên khung nhưng hiện chữ chờ
  if (!heroData) {
    return (
      <section className="hero">
        <div className="container hero-container" style={{ justifyContent: "center", alignItems: "center", minHeight: "300px" }}>
          <p style={{ color: "#5A6E5B", fontWeight: "bold" }}>🔄 Đang tải nội dung biểu ngữ từ hệ thống...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="hero">
      <div className="container hero-container">
        
        <div className="hero-left">
          <span className="badge">
            🌟 Trường Mầm Non Song Ngữ
          </span>

          {/* 3. Đổ tiêu đề động từ Supabase vào đây */}
          <h1>
            {heroData.title}
          </h1>

          {/* 4. Đổ nội dung mô tả động từ Supabase vào đây */}
          <p>
            {heroData.content}
          </p>

          <div className="hero-buttons">
            <button>Khám Phá</button>
            <button className="outline">
              Tìm Hiểu Thêm
            </button>
          </div>
        </div>

        <div className="hero-right">
          {/* 5. Thay link ảnh cứng bằng link image_url động từ Storage Supabase */}
          <img
            src={heroData.image_url || "https://images.unsplash.com/photo-1509062522246-3755977927d7"}
            alt={heroData.title}
          />
        </div>

      </div>
    </section>
  );
}