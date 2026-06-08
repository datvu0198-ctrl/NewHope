function News() {
  const news = [
    {
      title: "Ngày Hội Gia Đình 2026",
      desc: "Sự kiện kết nối phụ huynh và học sinh với nhiều hoạt động thú vị.",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Workshop Kỹ Năng Cho Bé",
      desc: "Hoạt động phát triển kỹ năng giao tiếp và sáng tạo.",
      image:
        "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop",
    },
  ]

  return (
    <section className="pt-36 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">
          <h1 className="text-6xl font-black text-[#3A4D39] mb-6">
            Tin Tức & Hoạt Động
          </h1>

          <p className="text-xl text-gray-600">
            Những hoạt động nổi bật tại New Hope, nơi trẻ em được khám phá và phát triển toàn diện.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {news.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[35px] overflow-hidden shadow-xl hover:-translate-y-3 duration-300"
            >
              <img
                src={item.image}
                className="h-[320px] w-full object-cover"
              />

              <div className="p-8">
                <h2 className="text-3xl font-black text-[#3A4D39] mb-4">
                  {item.title}
                </h2>

                <p className="text-lg text-gray-600 leading-relaxed">
                  {item.desc}
                </p>

                <button className="mt-6 text-[#7FB77E] font-bold">
                  Đọc Thêm →
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default News