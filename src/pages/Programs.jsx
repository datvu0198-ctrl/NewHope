import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import "../styles/programs.css";

// ── Fallback khi DB chưa có dữ liệu ─────────────────────────────────────────
const DEFAULT_PROGRAMS = [
  {
    id: "d1", emoji: "🌱", age: "12 – 24 tháng", name: "Lớp Nhà Trẻ",
    color: "#e8f5e3",
    features: "Phát triển vận động|Kích thích giác quan|Nhận thức ngôn ngữ|Cảm xúc an toàn",
    schedule: "7:00 – 17:00", fee: "5.500.000đ",
  },
  {
    id: "d2", emoji: "🌸", age: "24 – 36 tháng", name: "Lớp Mầm",
    color: "#fce4ec",
    features: "Học chữ & số|Tiếng Anh cơ bản|Kỹ năng tự lập|Hoạt động sáng tạo",
    schedule: "7:00 – 17:30", fee: "6.200.000đ",
  },
  {
    id: "d3", emoji: "☀️", age: "3 – 4 tuổi", name: "Lớp Chồi",
    color: "#fff3e0", popular: true,
    features: "Toán tư duy|STEAM vui nhộn|Kỹ năng xã hội|Tiếng Anh giao tiếp",
    schedule: "7:00 – 17:30", fee: "7.000.000đ",
  },
  {
    id: "d4", emoji: "🌟", age: "4 – 5 tuổi", name: "Lớp Lá",
    color: "#f3e5f5",
    features: "Chuẩn bị lớp 1|Cambridge nâng cao|Scratch Jr|Kỹ năng lãnh đạo",
    schedule: "7:00 – 17:30", fee: "7.800.000đ",
  },
];

const DEFAULT_EXTRAS = [
  { icon: "🎵", name: "Âm Nhạc",  desc: "Piano, violin, múa"        },
  { icon: "🎨", name: "Mỹ Thuật", desc: "Vẽ và sáng tạo"            },
  { icon: "⚽", name: "Thể Thao", desc: "Yoga và bóng đá"            },
  { icon: "🔬", name: "STEAM",    desc: "Khoa học thực nghiệm"       },
];

export default function Programs() {
  const [programs, setPrograms] = useState(DEFAULT_PROGRAMS);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    supabase
      .from("programs")
      .select("*")
      .order("id")
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          setPrograms(data);
        }
        setLoading(false);
      });
  }, []);

  // Parse features: có thể là string "A|B|C" hoặc array
  const getFeatures = (features) => {
    if (!features) return [];
    if (Array.isArray(features)) return features;
    return features.split("|").map(f => f.trim()).filter(Boolean);
  };

  return (
    <div className="programs-page">

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="programs-hero">
        <div className="hero-blur"></div>
        <div className="container hero-content">
          <span className="mini-badge">📚 Chương Trình Học</span>
          <h1>Học Tập <span>Vui Vẻ</span> & Phát Triển Toàn Diện</h1>
          <p>
            Chương trình chuẩn quốc tế Cambridge Early Years,
            kết hợp giáo dục hiện đại và môi trường song ngữ sáng tạo.
          </p>
        </div>
      </section>

      {/* ── PROGRAMS ────────────────────────────────────────────────────── */}
      <section className="programs-section">
        <div className="container">
          <div className="section-title">
            <span>🌈 Chương Trình</span>
            <h2>Phù Hợp Với <span>Từng Độ Tuổi</span></h2>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", padding: "60px", color: "#8a9e8b", fontSize: "16px" }}>
              ⏳ Đang tải chương trình...
            </div>
          ) : (
            <div className="programs-grid">
              {programs.map((p) => {
                const features = getFeatures(p.features);
                // Xác định class màu từ color hex hoặc tên màu cũ
                const colorMap = {
                  green: "#e8f5e3", pink: "#fce4ec",
                  orange: "#fff3e0", purple: "#f3e5f5",
                };
                const bgColor = colorMap[p.color] || p.color || "#f0faf0";

                return (
                  <div
                    key={p.id}
                    className="program-card"
                    style={{ background: bgColor }}
                  >
                    {p.popular && (
                      <div className="popular-badge">⭐ Phổ Biến</div>
                    )}

                    <div className="program-top">
                      <div className="program-icon">{p.emoji}</div>
                      <span>{p.age}</span>
                    </div>

                    <h3>{p.name}</h3>

                    <ul>
                      {features.map((f, i) => (
                        <li key={i}>✓ {f}</li>
                      ))}
                    </ul>

                    <div className="program-bottom">
                      <div>
                        <small>Giờ học</small>
                        <p>{p.schedule}</p>
                      </div>
                      <div className="price">{p.fee}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── EXTRAS (tĩnh) ───────────────────────────────────────────────── */}
      <section className="extras-section">
        <div className="container">
          <div className="section-title">
            <span>🎨 Ngoại Khóa</span>
            <h2>Khơi Dậy <span>Tài Năng</span></h2>
          </div>
          <div className="extras-grid">
            {DEFAULT_EXTRAS.map((item, i) => (
              <div className="extra-card" key={i}>
                <div className="extra-icon">{item.icon}</div>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <section className="program-cta">
        <div className="container cta-box">
          <h2>Đăng Ký Tham Quan Trường</h2>
          <p>Gặp gỡ giáo viên và trải nghiệm môi trường học tập hiện đại.</p>
          <Link to="/contact">Đăng Ký Miễn Phí →</Link>
        </div>
      </section>

    </div>
  );
}