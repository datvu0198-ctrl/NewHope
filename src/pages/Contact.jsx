import "../styles/contact.css"
import { useState } from "react"
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaPaperPlane,
} from "react-icons/fa"

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    child_age: "",
    message: "",
  })

  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    setSent(true)

    setTimeout(() => {
      setSent(false)
    }, 3000)

    setForm({
      name: "",
      phone: "",
      email: "",
      child_age: "",
      message: "",
    })
  }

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

              <a href="#">
                <FaFacebookF />
              </a>

              <a href="#">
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
                  ✨ Đăng Ký Tư Vấn
                </span>

                <h2>Gửi Tin Nhắn</h2>

                <p>
                  Điền thông tin để nhận tư vấn miễn phí từ đội ngũ chuyên môn.
                </p>

              </div>

              {sent && (
                <div className="success-alert">
                  ✅ Tin nhắn đã được gửi thành công!
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="form-grid">

                  <div className="input-group">

                    <label>Họ Và Tên</label>

                    <input
                      type="text"
                      placeholder="Nguyễn Văn A"
                      value={form.name}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          name: e.target.value,
                        })
                      }
                    />

                  </div>

                  <div className="input-group">

                    <label>Số Điện Thoại</label>

                    <input
                      type="tel"
                      placeholder="0909 xxx xxx"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          phone: e.target.value,
                        })
                      }
                    />

                  </div>

                </div>

                <div className="form-grid">

                  <div className="input-group">

                    <label>Email</label>

                    <input
                      type="email"
                      placeholder="example@gmail.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          email: e.target.value,
                        })
                      }
                    />

                  </div>

                  <div className="input-group">

                    <label>Độ Tuổi Của Bé</label>

                    <input
                      type="text"
                      placeholder="Ví dụ: 4 tuổi"
                      value={form.child_age}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          child_age: e.target.value,
                        })
                      }
                    />

                  </div>

                </div>

                <div className="input-group">

                  <label>Nội Dung</label>

                  <textarea
                    rows="5"
                    placeholder="Chia sẻ điều bạn muốn tư vấn..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        message: e.target.value,
                      })
                    }
                  ></textarea>

                </div>

                <button type="submit" className="submit-btn">

                  <FaPaperPlane />

                  Gửi Yêu Cầu Tư Vấn

                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Contact