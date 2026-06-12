import { useEffect } from "react";
import { supabase } from "../services/supabase";

export default function Test() {
  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from("settings")
        .select("*");

      console.log("Dữ liệu Supabase trả về:", data);
      if (error) console.log("Lỗi kết nối:", error);
    };

    load();
  }, []);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Đang kiểm tra kết nối Supabase...</h2>
      <p>Hãy nhấn F12 và chọn tab <b>Console</b> để xem kết quả dữ liệu.</p>
    </div>
  );
}