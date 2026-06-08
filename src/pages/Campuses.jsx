function Campuses() {
  return (
    <div className="pt-36 pb-20 px-6 max-w-6xl mx-auto">
      <h1 className="text-5xl font-black text-[#3A4D39] mb-10">
        Hệ Thống Cơ Sở
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-[#F8F5F0] p-10 rounded-[30px] shadow-lg">
          <h2 className="text-3xl font-bold text-[#3A4D39] mb-4">
            Cơ Sở Quận 1
          </h2>

          <p className="text-xl text-gray-700">
            123 Nguyễn Huệ, Quận 1, TP.HCM
          </p>
        </div>

        <div className="bg-[#F8F5F0] p-10 rounded-[30px] shadow-lg">
          <h2 className="text-3xl font-bold text-[#3A4D39] mb-4">
            Cơ Sở Thủ Đức
          </h2>

          <p className="text-xl text-gray-700">
            456 Võ Văn Ngân, Thủ Đức, TP.HCM
          </p>
        </div>

      </div>
    </div>
  )
}

export default Campuses
