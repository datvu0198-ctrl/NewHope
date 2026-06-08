export default function Stats() {

  const stats = [
    {
      number:"500+",
      label:"Học Sinh"
    },

    {
      number:"50+",
      label:"Giáo Viên"
    },

    {
      number:"98%",
      label:"Phụ Huynh Hài Lòng"
    }
  ];

  return (
    <section className="stats">

      <div className="container">

        <div
          style={{
            display:"grid",
            gridTemplateColumns:"repeat(3,1fr)",
            gap:"30px"
          }}
        >

          {stats.map((item,index)=>(

            <div
              key={index}
              style={{
                background:"white",
                padding:"40px",
                borderRadius:"24px",
                textAlign:"center",
                boxShadow:"0 10px 30px rgba(0,0,0,0.05)"
              }}
            >

              <h2
                style={{
                  color:"#6ea06a",
                  fontSize:"42px"
                }}
              >
                {item.number}
              </h2>

              <p>{item.label}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}