

import { useState, useEffect } from "react";
import { supabase } from "../services/supabase";
import "../styles/gallery.css";

const CATEGORIES = ["Tất Cả", "Lớp Học", "Hoạt Động", "Sự Kiện", "Cơ Sở Vật Chất"];

// Fallback khi DB chưa có ảnh
const DEFAULT_PHOTOS = [
  { id:"d1", image_url:"", caption:"Giờ Vẽ Sáng Tạo",       category:"Hoạt Động",        desc:"Trẻ tự do sáng tạo cùng màu sắc.",         emoji:"🎨" },
  { id:"d2", image_url:"", caption:"Học Tiếng Anh",          category:"Lớp Học",          desc:"Lớp học với giáo viên bản ngữ.",           emoji:"📚" },
  { id:"d3", image_url:"", caption:"Âm Nhạc Vui Vẻ",         category:"Hoạt Động",        desc:"Phát triển cảm xúc qua âm nhạc.",          emoji:"🎵" },
  { id:"d4", image_url:"", caption:"Thể Dục Năng Động",      category:"Hoạt Động",        desc:"Rèn luyện thể chất mỗi ngày.",             emoji:"🏃" },
  { id:"d5", image_url:"", caption:"Ngày Hội Môi Trường",    category:"Sự Kiện",          desc:"Trẻ cùng nhau trồng cây xanh.",            emoji:"🌱" },
  { id:"d6", image_url:"", caption:"Lễ Tổng Kết",            category:"Sự Kiện",          desc:"Những khoảnh khắc đáng nhớ.",              emoji:"🎪" },
  { id:"d7", image_url:"", caption:"Bể Bơi Mini",            category:"Cơ Sở Vật Chất",  desc:"Không gian vui chơi an toàn.",             emoji:"🏊" },
  { id:"d8", image_url:"", caption:"Bữa Trưa Dinh Dưỡng",   category:"Hoạt Động",        desc:"Thực đơn khoa học mỗi ngày.",              emoji:"🍱" },
  { id:"d9", image_url:"", caption:"STEAM Vui Nhộn",         category:"Lớp Học",          desc:"Khám phá khoa học qua trải nghiệm.",       emoji:"🔬" },
];

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [active, setActive] = useState("Tất Cả");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("gallery").select("*").order("id", { ascending: false })
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) setPhotos(data);
        else setPhotos(DEFAULT_PHOTOS);
        setLoading(false);
      });
  }, []);

  // Lấy danh sách category động từ DB (+ "Tất Cả")
  const dbCategories = ["Tất Cả", ...new Set(
    photos.filter(p => p.category).map(p => p.category)
  )];
  const catList = dbCategories.length > 1 ? dbCategories : CATEGORIES;

  const filtered = active === "Tất Cả"
    ? photos
    : photos.filter(p => p.category === active);

  return (
    <div className="gallery-page">

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="gallery-hero">
        <div className="hero-blur"></div>
        <div className="container gallery-hero-content">
          <span className="gallery-badge">🖼️ Thư Viện Ảnh</span>
          <h1>Khoảnh Khắc <span>Đáng Nhớ</span></h1>
          <p>Những hình ảnh chân thật từ hành trình học tập, vui chơi và phát triển của các bé tại New Hope.</p>
        </div>
      </section>

      {/* ── FILTER ──────────────────────────────────────────────────────── */}
      <section className="filter-section">
        <div className="container filter-wrap">
          {catList.map((cat, i) => (
            <button key={i} onClick={() => setActive(cat)} className={active === cat ? "active" : ""}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ── GRID ────────────────────────────────────────────────────────── */}
      <section className="gallery-grid-section">
        <div className="container">
          {loading ? (
            <div style={{ textAlign:"center", padding:"80px", color:"#8a9e8b", fontSize:"18px" }}>⏳ Đang tải ảnh...</div>
          ) : (
            <div className="gallery-grid">
              {filtered.map((photo) => (
                <div className="gallery-card" key={photo.id}>
                  <div className="gallery-image">
                    <div className="gallery-overlay"></div>
                    {photo.image_url
                      ? <img src={photo.image_url} alt={photo.caption || ""}
                          style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
                          onError={(e) => { e.target.style.display="none"; e.target.nextSibling.style.display="flex"; }} />
                      : null
                    }
                    {/* Emoji fallback */}
                    <span style={{ display: photo.image_url ? "none" : "flex" }}>
                      {photo.emoji || "🖼️"}
                    </span>
                  </div>
                  <div className="gallery-content">
                    {photo.category && <small>{photo.category}</small>}
                    <h3>{photo.caption || photo.title}</h3>
                    {photo.desc && <p>{photo.desc}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="empty-gallery">
              <span>📭</span>
              <h3>Không có ảnh trong danh mục này</h3>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
