import "../styles/about.css";
import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import { Sparkles, Heart, Star, Users, GraduationCap, ShieldCheck } from "lucide-react";

// ── Fallback defaults (hiển thị khi DB chưa có dữ liệu) ──────────────────────
const DEFAULT_STATS = [
  { id: "d1", icon: "graduation", title: "12+ Năm",       description: "Kinh nghiệm giáo dục trẻ" },
  { id: "d2", icon: "users",      title: "500+",           description: "Học sinh theo học"         },
  { id: "d3", icon: "shield",     title: "Chuẩn Quốc Tế", description: "Cambridge Early Years"     },
];
const DEFAULT_TIMELINE = [
  { id: "t1", year: "2012", description: "Thành lập trường"      },
  { id: "t2", year: "2015", description: "Mở rộng thêm cơ sở"   },
  { id: "t3", year: "2018", description: "Đạt chuẩn Cambridge"   },
  { id: "t4", year: "2023", description: "Top trường uy tín HCM" },
];
const DEFAULT_VALUES = [
  { id: "v1", icon: "heart",    title: "Yêu Thương", description: "Mỗi trẻ đều được quan tâm và tôn trọng như một cá nhân đặc biệt."          },
  { id: "v2", icon: "sparkles", title: "Phát Triển", description: "Khuyến khích tư duy sáng tạo và phát triển toàn diện."                     },
  { id: "v3", icon: "users",    title: "Đồng Hành",  description: "Luôn sát cánh cùng phụ huynh trong hành trình nuôi dạy trẻ."               },
  { id: "v4", icon: "star",     title: "Xuất Sắc",   description: "Không ngừng nâng cao chất lượng giáo dục và trải nghiệm học tập."          },
];
const DEFAULT_TEAM = [
  { id: "m1", emoji: "👩‍💼", name: "Cô Phương Linh",   role: "Hiệu Trưởng",           experience: "15 năm kinh nghiệm" },
  { id: "m2", emoji: "👨‍🏫", name: "Thầy David Brown",  role: "Giáo Viên Tiếng Anh",  experience: "Giáo viên bản ngữ"  },
  { id: "m3", emoji: "👩‍🏫", name: "Cô Thanh Hoa",     role: "Giáo Viên Mầm",         experience: "10 năm kinh nghiệm" },
  { id: "m4", emoji: "👩‍⚕️", name: "Cô Mai Linh",      role: "Chuyên Gia Dinh Dưỡng", experience: "Thạc sĩ Dinh Dưỡng" },
];
const DEFAULT_STORY = {
  title:   "Hành Trình",
  content: "Chúng tôi bắt đầu từ khát vọng tạo ra một môi trường học tập mà trẻ em luôn háo hức mỗi sáng thức dậy.|Từ những lớp học đầu tiên với 30 học sinh, New Hope đã phát triển thành hệ thống giáo dục được nhiều gia đình tin tưởng.",
};

// ── Icon components ────────────────────────────────────────────────────────────
const StatIcon = ({ icon }) => {
  if (icon === "users")  return <Users size={40} />;
  if (icon === "shield") return <ShieldCheck size={40} />;
  return <GraduationCap size={40} />;
};
const ValueIcon = ({ icon }) => {
  if (icon === "sparkles") return <Sparkles size={28} />;
  if (icon === "users")    return <Users size={28} />;
  if (icon === "star")     return <Star size={28} />;
  return <Heart size={28} />;
};

export default function About() {
  const [aboutData,   setAboutData]   = useState({ title: "", content: "", image_url: "" });
  const [storyData,   setStoryData]   = useState(DEFAULT_STORY);
  const [stats,       setStats]       = useState(DEFAULT_STATS);
  const [timeline,    setTimeline]    = useState(DEFAULT_TIMELINE);
  const [values,      setValues]      = useState(DEFAULT_VALUES);
  const [teamMembers, setTeamMembers] = useState(DEFAULT_TEAM);

  useEffect(() => {
    // Hero about
    supabase.from("site_settings").select("*").eq("section", "about").maybeSingle()
      .then(({ data }) => {
        if (data) setAboutData({ title: data.title || "", content: data.content || "", image_url: data.image_url || "" });
      });

    // Story (tiêu đề + mô tả bên trái timeline)
    supabase.from("site_settings").select("*").eq("section", "about_story").maybeSingle()
      .then(({ data }) => {
        if (data) setStoryData({ title: data.title || DEFAULT_STORY.title, content: data.content || DEFAULT_STORY.content });
      });

    // Stats
    supabase.from("about_stats").select("*").order("id")
      .then(({ data }) => { if (data && data.length > 0) setStats(data); });

    // Timeline
    supabase.from("about_timeline").select("*").order("year")
      .then(({ data }) => { if (data && data.length > 0) setTimeline(data); });

    // Values
    supabase.from("about_values").select("*").order("id")
      .then(({ data }) => { if (data && data.length > 0) setValues(data); });

    // Team
    supabase.from("team").select("*").order("id")
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) setTeamMembers(data);
      });
  }, []);

  // Tách content story thành 2 đoạn (ngăn cách bằng |)
  const storyParagraphs = storyData.content
    ? storyData.content.split("|").map(s => s.trim()).filter(Boolean)
    : [];

  return (
    <div className="about-page">

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="about-hero">
        <div className="hero-bg"></div>
        <div className="container about-hero-content">

          <div className="about-left">
            <span className="about-badge">🌱 Về Chúng Tôi</span>
            <h1>{aboutData.title || "Chào Mừng Đến New Hope"}</h1>
            <p>{aboutData.content}</p>
            {aboutData.image_url && (
              <img src={aboutData.image_url} alt="Ảnh giới thiệu" className="about-main-image"
                onError={(e) => { e.target.style.display = "none"; }} />
            )}
            <div className="about-buttons">
              <button>Khám Phá</button>
              <button className="outline-btn">Liên Hệ Ngay</button>
            </div>
          </div>

          <div className="about-right">
            {stats.map((item, i) => (
              <div className={`hero-card ${i % 2 === 0 ? "floating" : "delay"}`} key={item.id}>
                <div className="hero-icon"><StatIcon icon={item.icon} /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── STORY ─────────────────────────────────────────────────────────── */}
      <section className="story-section">
        <div className="container story-grid">
          <div>
            <span className="section-mini">📖 Câu Chuyện</span>
            {/* Tiêu đề: phần trước dấu cách cuối là text thường, phần sau là text màu xanh */}
            <h2>
              {storyData.title.includes(" ")
                ? <>
                    {storyData.title.split(" ").slice(0, -1).join(" ")}{" "}
                    <span>{storyData.title.split(" ").slice(-1)[0]}</span>
                  </>
                : <>{storyData.title}</>
              }
            </h2>
            {storyParagraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="timeline">
            {timeline.map((item) => (
              <div className="timeline-card" key={item.id}>
                <h3>{item.year}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ────────────────────────────────────────────────────────── */}
      <section className="values-section">
        <div className="container">
          <div className="section-title">
            <span>💚 Giá Trị</span>
            <h2>Giá Trị <span>Cốt Lõi</span></h2>
          </div>
          <div className="values-grid">
            {values.map((item) => (
              <div className="value-card" key={item.id}>
                <div className="value-icon"><ValueIcon icon={item.icon} /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ──────────────────────────────────────────────────────────── */}
      <section className="team-section">
        <div className="container">
          <div className="section-title">
            <span>👨‍🏫 Đội Ngũ</span>
            <h2>Những Người <span>Truyền Cảm Hứng</span></h2>
          </div>
          <div className="team-grid">
            {teamMembers.map((person) => (
              <div className="team-card" key={person.id}>
                <div className="team-avatar">{person.emoji || "👤"}</div>
                <h3>{person.name}</h3>
                <h4>{person.role}</h4>
                <span>{person.experience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}