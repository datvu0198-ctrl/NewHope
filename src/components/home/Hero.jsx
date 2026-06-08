import "../../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero">

      <div className="container hero-container">

        <div className="hero-left">

          <span className="badge">
            🌟 Trường Mầm Non Song Ngữ
          </span>

          <h1>
            Nuôi Dưỡng
            <span> Tương Lai </span>
            Cho Trẻ
          </h1>

          <p>
            Môi trường giáo dục hiện đại,
            phát triển toàn diện tư duy,
            sáng tạo và kỹ năng sống.
          </p>

          <div className="hero-buttons">
            <button>Khám Phá</button>
            <button className="outline">
              Tìm Hiểu Thêm
            </button>
          </div>

        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7"
            alt=""
          />
        </div>

      </div>

    </section>
  );
}