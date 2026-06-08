import "../../styles/features.css";

export default function Features() {

  const data = [
    {
      icon:"🎨",
      title:"Phát Triển Sáng Tạo",
      desc:"Khơi dậy trí tưởng tượng và tư duy nghệ thuật."
    },

    {
      icon:"🌍",
      title:"Song Ngữ Quốc Tế",
      desc:"Giúp trẻ tiếp cận tiếng Anh tự nhiên mỗi ngày."
    },

    {
      icon:"⚽",
      title:"Vận Động Thể Chất",
      desc:"Hoạt động ngoài trời và kỹ năng vận động."
    }
  ];

  return (
    <section className="features">

      <div className="container">

        <div className="title">
          <h2>Tại Sao Chọn Chúng Tôi</h2>
          <p>Môi trường học tập hiện đại cho trẻ</p>
        </div>

        <div className="feature-grid">

          {data.map((item,index)=>(

            <div className="feature-card" key={index}>

              <div className="icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}