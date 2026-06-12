import { useEffect, useState } from "react";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import Stats from "../components/home/Stats";
import { supabase } from "../services/supabase";

export default function Home() {
  const [heroData, setHeroData] = useState(null);

  useEffect(() => {
    loadHero();
  }, []);

  const loadHero = async () => {
    try {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("section", "hero")
        .single();

      if (error) {
        console.error("Lỗi tải Hero:", error);
        return;
      }

      // ==== THÊM DÒNG NÀY ĐỂ HIỂN THỊ KẾT QUẢ KHI TEST ====
      console.log("🍏 Dữ liệu từ bảng site_settings trả về:", data);
      // ===================================================

      setHeroData(data);
    } catch (err) {
      console.error("Supabase Error:", err);
    }
  };

  return (
    <>
      <Hero heroData={heroData} />
      <Stats />
      <Features />
    </>
  );
}