import "../styles/about.css";
import {
  Sparkles,
  Heart,
  Star,
  Users,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

const team = [
  {
    name: "Cô Phương Linh",
    role: "Hiệu Trưởng",
    emoji: "👩‍💼",
    exp: "15 năm kinh nghiệm",
  },

  {
    name: "Thầy David Brown",
    role: "Giáo Viên Tiếng Anh",
    emoji: "👨‍🏫",
    exp: "Giáo viên bản ngữ",
  },

  {
    name: "Cô Thanh Hoa",
    role: "Giáo Viên Mầm",
    emoji: "👩‍🏫",
    exp: "10 năm kinh nghiệm",
  },

  {
    name: "Cô Mai Linh",
    role: "Chuyên Gia Dinh Dưỡng",
    emoji: "👩‍⚕️",
    exp: "Thạc sĩ Dinh Dưỡng",
  },
];

const values = [
  {
    icon: <Heart size={28} />,
    title: "Yêu Thương",
    desc: "Mỗi trẻ đều được quan tâm và tôn trọng như một cá nhân đặc biệt.",
  },

  {
    icon: <Sparkles size={28} />,
    title: "Phát Triển",
    desc: "Khuyến khích tư duy sáng tạo và phát triển toàn diện.",
  },

  {
    icon: <Users size={28} />,
    title: "Đồng Hành",
    desc: "Luôn sát cánh cùng phụ huynh trong hành trình nuôi dạy trẻ.",
  },

  {
    icon: <Star size={28} />,
    title: "Xuất Sắc",
    desc: "Không ngừng nâng cao chất lượng giáo dục và trải nghiệm học tập.",
  },
];

export default function About() {
  return (
    <div className="about-page">

      {/* HERO */}
      <section className="about-hero">

        <div className="hero-bg"></div>

        <div className="container about-hero-content">

          <div className="about-left">

            <span className="about-badge">
              🌱 Về Chúng Tôi
            </span>

            <h1>
              Nuôi Dưỡng
              <span> Tương Lai </span>
              Bằng Yêu Thương
            </h1>

            <p>
              New Hope là môi trường giáo dục song ngữ hiện đại,
              nơi trẻ được phát triển toàn diện về tư duy, cảm xúc
              và kỹ năng sống.
            </p>

            <div className="about-buttons">
              <button>Khám Phá</button>

              <button className="outline-btn">
                Liên Hệ Ngay
              </button>
            </div>

          </div>

          <div className="about-right">

            <div className="hero-card floating">

              <div className="hero-icon">
                <GraduationCap size={40} />
              </div>

              <h3>12+ Năm</h3>

              <p>Kinh nghiệm giáo dục trẻ</p>

            </div>

            <div className="hero-card delay">

              <div className="hero-icon">
                <Users size={40} />
              </div>

              <h3>500+</h3>

              <p>Học sinh theo học</p>

            </div>

            <div className="hero-card floating">

              <div className="hero-icon">
                <ShieldCheck size={40} />
              </div>

              <h3>Chuẩn Quốc Tế</h3>

              <p>Cambridge Early Years</p>

            </div>

          </div>

        </div>

      </section>

      {/* STORY */}
      <section className="story-section">

        <div className="container story-grid">

          <div>

            <span className="section-mini">
              📖 Câu Chuyện
            </span>

            <h2>
              Hành Trình
              <span> 12+ Năm </span>
            </h2>

            <p>
              Chúng tôi bắt đầu từ khát vọng tạo ra một môi trường
              học tập mà trẻ em luôn háo hức mỗi sáng thức dậy.
            </p>

            <p>
              Từ những lớp học đầu tiên với 30 học sinh,
              New Hope đã phát triển thành hệ thống
              giáo dục được nhiều gia đình tin tưởng.
            </p>

          </div>

          <div className="timeline">

            <div className="timeline-card">
              <h3>2012</h3>
              <p>Thành lập trường</p>
            </div>

            <div className="timeline-card">
              <h3>2015</h3>
              <p>Mở rộng thêm cơ sở</p>
            </div>

            <div className="timeline-card">
              <h3>2018</h3>
              <p>Đạt chuẩn Cambridge</p>
            </div>

            <div className="timeline-card">
              <h3>2023</h3>
              <p>Top trường uy tín HCM</p>
            </div>

          </div>

        </div>

      </section>

      {/* VALUES */}
      <section className="values-section">

        <div className="container">

          <div className="section-title">

            <span>💚 Giá Trị</span>

            <h2>
              Giá Trị
              <span> Cốt Lõi </span>
            </h2>

          </div>

          <div className="values-grid">

            {values.map((item, index) => (

              <div className="value-card" key={index}>

                <div className="value-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p>{item.desc}</p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* TEAM */}
      <section className="team-section">

        <div className="container">

          <div className="section-title">

            <span>👨‍🏫 Đội Ngũ</span>

            <h2>
              Những Người
              <span> Truyền Cảm Hứng </span>
            </h2>

          </div>

          <div className="team-grid">

            {team.map((person, index) => (

              <div className="team-card" key={index}>

                <div className="team-avatar">
                  {person.emoji}
                </div>

                <h3>{person.name}</h3>

                <h4>{person.role}</h4>

                <span>{person.exp}</span>

              </div>

            ))}

          </div>

        </div>

      </section>

    </div>
  );
}