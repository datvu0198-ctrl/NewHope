
import "../styles/contact.css"

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa"

function Contact() {
  const info = [
    {
      icon: <FaMapMarkerAlt />,
      title: "Địa Chỉ",
      text: "123 Đường ABC, Quận 7, TP.HCM",
    },
    {
      icon: <FaPhoneAlt />,
      title: "Điện Thoại",
      text: "0909 999 999",
    },
    {
      icon: <FaEnvelope />,
      title: "Email",
      text: "info@newhopestars.edu.vn",
    },
    {
      icon: <FaClock />,
      title: "Giờ Làm Việc",
      text: "Thứ 2 - Thứ 6 | 07:00 - 17:30",
    },
  ]

  return (
    <div className="contact-page">

      {/* HERO */}
      <section className="contact-hero">

        <div className="hero-circle one"></div>
        <div className="hero-circle two"></div>

        <div className="contact-container hero-content">

          <div className="contact-badge">
            📞 Liên Hệ Với Chúng Tôi
          </div>

          <h1 className="contact-heading">
            Nuôi Dưỡng
            <span> Tương Lai </span>
            Của Trẻ
          </h1>

          <p className="contact-subtitle">
            Đội ngũ New Hope luôn sẵn sàng lắng nghe và đồng hành
            cùng phụ huynh trong hành trình phát triển của bé yêu.
          </p>

        </div>

      </section>

      {/* MAIN */}
      <section className="contact-main">

        <div className="contact-container contact-grid">

          {/* LEFT */}
          <div>

            <div className="section-intro">

              <span className="section-tag">
                THÔNG TIN LIÊN HỆ
              </span>

              <h2>
                Kết Nối Với
                <span> Nhà Trường</span>
              </h2>

              <p>
                Chúng tôi luôn sẵn sàng hỗ trợ và giải đáp mọi thắc mắc
                từ phụ huynh.
              </p>

            </div>

            <div className="info-list">

              {info.map((item, index) => (
                <div className="info-card" key={index}>

                  <div className="info-icon">
                    {item.icon}
                  </div>

                  <div>

                    <h4>{item.title}</h4>

                    <p>{item.text}</p>

                  </div>

                </div>
              ))}

            </div>

            {/* SOCIAL */}
            <div className="socials">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram />
              </a>

            </div>

            {/* MAP */}
            <div className="map-card">

              <div className="map-overlay"></div>

              <div className="map-content">

                <div className="map-icon">
                  🏫
                </div>

                <h3>New Hope</h3>

                <p>123 Đường ABC, Quận 7, TP.HCM</p>

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className="form-wrapper">

            <div className="form-glow"></div>

            <div className="contact-form-box">

              <div className="form-top">

                <span className="form-badge">
                  ✨ Liên Hệ Nhanh
                </span>

                <h2>Tư Vấn Tuyển Sinh</h2>

                <p>
                  Chọn phương thức liên hệ thuận tiện nhất để nhận tư vấn
                  từ đội ngũ New Hope.
                </p>

              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                  marginTop: "30px",
                }}
              >

                <a
                  href="https://zalo.me/0909999999"
                  target="_blank"
                  rel="noreferrer"
                  className="submit-btn"
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                  }}
                >
                  💬 Tư Vấn Qua Zalo
                </a>

                <a
                  href="https://m.me/yourfanpage"
                  target="_blank"
                  rel="noreferrer"
                  className="submit-btn"
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                  }}
                >
                  📘 Chat Messenger
                </a>

                <a
                  href="tel:0909999999"
                  className="submit-btn"
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                  }}
                >
                  ☎️ Gọi Hotline
                </a>

                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="submit-btn"
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                  }}
                >
                  📍 Xem Đường Đi
                </a>

              </div>

              <div
                style={{
                  marginTop: "35px",
                  padding: "24px",
                  borderRadius: "20px",
                  background: "#f7faf5",
                  textAlign: "center",
                }}
              >

                <h3
                  style={{
                    marginBottom: "10px",
                    color: "#4d7c4d",
                  }}
                >
                  🎓 Tuyển Sinh Năm Học 2026
                </h3>

                <p
                  style={{
                    margin: 0,
                    color: "#666",
                    lineHeight: 1.7,
                  }}
                >
                  Nhận tư vấn miễn phí về chương trình học,
                  học phí, lịch tham quan trường và các ưu đãi
                  dành cho học sinh mới.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Contact
