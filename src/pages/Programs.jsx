import { Link } from "react-router-dom";
import "../styles/programs.css";

const programs = [
  {
    emoji: "🌱",
    age: "12 – 24 tháng",
    name: "Lớp Nhà Trẻ",
    color: "green",
    features: [
      "Phát triển vận động",
      "Kích thích giác quan",
      "Nhận thức ngôn ngữ",
      "Cảm xúc an toàn",
    ],
    schedule: "7:00 – 17:00",
    fee: "5.500.000đ",
  },

  {
    emoji: "🌸",
    age: "24 – 36 tháng",
    name: "Lớp Mầm",
    color: "pink",
    features: [
      "Học chữ & số",
      "Tiếng Anh cơ bản",
      "Kỹ năng tự lập",
      "Hoạt động sáng tạo",
    ],
    schedule: "7:00 – 17:30",
    fee: "6.200.000đ",
  },

  {
    emoji: "☀️",
    age: "3 – 4 tuổi",
    name: "Lớp Chồi",
    color: "orange",
    popular: true,
    features: [
      "Toán tư duy",
      "STEAM vui nhộn",
      "Kỹ năng xã hội",
      "Tiếng Anh giao tiếp",
    ],
    schedule: "7:00 – 17:30",
    fee: "7.000.000đ",
  },

  {
    emoji: "🌟",
    age: "4 – 5 tuổi",
    name: "Lớp Lá",
    color: "purple",
    features: [
      "Chuẩn bị lớp 1",
      "Cambridge nâng cao",
      "Scratch Jr",
      "Kỹ năng lãnh đạo",
    ],
    schedule: "7:00 – 17:30",
    fee: "7.800.000đ",
  },
];

const extras = [
  {
    icon: "🎵",
    name: "Âm Nhạc",
    desc: "Piano, violin, múa",
  },

  {
    icon: "🎨",
    name: "Mỹ Thuật",
    desc: "Vẽ và sáng tạo",
  },

  {
    icon: "⚽",
    name: "Thể Thao",
    desc: "Yoga và bóng đá",
  },

  {
    icon: "🔬",
    name: "STEAM",
    desc: "Khoa học thực nghiệm",
  },
];

export default function Programs() {
  return (
    <div className="programs-page">

      {/* HERO */}

      <section className="programs-hero">

        <div className="hero-blur"></div>

        <div className="container hero-content">

          <span className="mini-badge">
            📚 Chương Trình Học
          </span>

          <h1>
            Học Tập
            <span> Vui Vẻ </span>
            & Phát Triển Toàn Diện
          </h1>

          <p>
            Chương trình chuẩn quốc tế Cambridge Early Years,
            kết hợp giáo dục hiện đại và môi trường song ngữ sáng tạo.
          </p>

        </div>

      </section>

      {/* PROGRAMS */}

      <section className="programs-section">

        <div className="container">

          <div className="section-title">

            <span>🌈 Chương Trình</span>

            <h2>
              Phù Hợp Với
              <span> Từng Độ Tuổi </span>
            </h2>

          </div>

          <div className="programs-grid">

            {programs.map((p, index) => (

              <div
                key={index}
                className={`program-card ${p.color}`}
              >

                {p.popular && (
                  <div className="popular-badge">
                    ⭐ Phổ Biến
                  </div>
                )}

                <div className="program-top">

                  <div className="program-icon">
                    {p.emoji}
                  </div>

                  <span>{p.age}</span>

                </div>

                <h3>{p.name}</h3>

                <ul>

                  {p.features.map((f, i) => (

                    <li key={i}>
                      ✓ {f}
                    </li>

                  ))}

                </ul>

                <div className="program-bottom">

                  <div>
                    <small>Giờ học</small>
                    <p>{p.schedule}</p>
                  </div>

                  <div className="price">
                    {p.fee}
                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* EXTRAS */}

      <section className="extras-section">

        <div className="container">

          <div className="section-title">

            <span>🎨 Ngoại Khóa</span>

            <h2>
              Khơi Dậy
              <span> Tài Năng </span>
            </h2>

          </div>

          <div className="extras-grid">

            {extras.map((item, index) => (

              <div className="extra-card" key={index}>

                <div className="extra-icon">
                  {item.icon}
                </div>

                <h3>{item.name}</h3>

                <p>{item.desc}</p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="program-cta">

        <div className="container cta-box">

          <h2>
            Đăng Ký Tham Quan Trường
          </h2>

          <p>
            Gặp gỡ giáo viên và trải nghiệm môi trường học tập hiện đại.
          </p>

          <Link to="/contact">
            Đăng Ký Miễn Phí →
          </Link>

        </div>

      </section>

    </div>
  );
}