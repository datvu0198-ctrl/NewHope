import { useState } from "react";
import "../styles/gallery.css";

const categories = [
  "Tất Cả",
  "Lớp Học",
  "Hoạt Động",
  "Sự Kiện",
  "Cơ Sở Vật Chất",
];

const photos = [
  {
    emoji: "🎨",
    cat: "Hoạt Động",
    title: "Giờ Vẽ Sáng Tạo",
    desc: "Trẻ tự do sáng tạo cùng màu sắc.",
  },

  {
    emoji: "📚",
    cat: "Lớp Học",
    title: "Học Tiếng Anh",
    desc: "Lớp học với giáo viên bản ngữ.",
  },

  {
    emoji: "🎵",
    cat: "Hoạt Động",
    title: "Âm Nhạc Vui Vẻ",
    desc: "Phát triển cảm xúc qua âm nhạc.",
  },

  {
    emoji: "🏃",
    cat: "Hoạt Động",
    title: "Thể Dục Năng Động",
    desc: "Rèn luyện thể chất mỗi ngày.",
  },

  {
    emoji: "🌱",
    cat: "Sự Kiện",
    title: "Ngày Hội Môi Trường",
    desc: "Trẻ cùng nhau trồng cây xanh.",
  },

  {
    emoji: "🎪",
    cat: "Sự Kiện",
    title: "Lễ Tổng Kết",
    desc: "Những khoảnh khắc đáng nhớ.",
  },

  {
    emoji: "🏊",
    cat: "Cơ Sở Vật Chất",
    title: "Bể Bơi Mini",
    desc: "Không gian vui chơi an toàn.",
  },

  {
    emoji: "🍱",
    cat: "Hoạt Động",
    title: "Bữa Trưa Dinh Dưỡng",
    desc: "Thực đơn khoa học mỗi ngày.",
  },

  {
    emoji: "🔬",
    cat: "Lớp Học",
    title: "STEAM Vui Nhộn",
    desc: "Khám phá khoa học qua trải nghiệm.",
  },
];

export default function Gallery() {

  const [active, setActive] = useState("Tất Cả");

  const filtered =
    active === "Tất Cả"
      ? photos
      : photos.filter((p) => p.cat === active);

  return (
    <div className="gallery-page">

      {/* HERO */}

      <section className="gallery-hero">

        <div className="hero-blur"></div>

        <div className="container gallery-hero-content">

          <span className="gallery-badge">
            🖼️ Thư Viện Ảnh
          </span>

          <h1>
            Khoảnh Khắc
            <span> Đáng Nhớ </span>
          </h1>

          <p>
            Những hình ảnh chân thật từ hành trình học tập,
            vui chơi và phát triển của các bé tại New Hope.
          </p>

        </div>

      </section>

      {/* FILTER */}

      <section className="filter-section">

        <div className="container filter-wrap">

          {categories.map((cat, index) => (

            <button
              key={index}
              onClick={() => setActive(cat)}
              className={active === cat ? "active" : ""}
            >
              {cat}
            </button>

          ))}

        </div>

      </section>

      {/* GRID */}

      <section className="gallery-grid-section">

        <div className="container">

          <div className="gallery-grid">

            {filtered.map((photo, index) => (

              <div className="gallery-card" key={index}>

                <div className="gallery-image">

                  <div className="gallery-overlay"></div>

                  <span>{photo.emoji}</span>

                </div>

                <div className="gallery-content">

                  <small>{photo.cat}</small>

                  <h3>{photo.title}</h3>

                  <p>{photo.desc}</p>

                </div>

              </div>

            ))}

          </div>

          {filtered.length === 0 && (

            <div className="empty-gallery">

              <span>📭</span>

              <h3>Không có ảnh</h3>

            </div>

          )}

        </div>

      </section>

    </div>
  );
}