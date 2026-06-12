import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import "../styles/admin.css";

// ─── Dashboard mock data ───────────────────────────────────────────────────────
const DASH_STATS = [
  { icon: "👧", label: "Tổng Học Sinh",  value: "512",    change: "+12 tháng này",  color: "linear-gradient(135deg,#34d399,#14b8a6)" },
  { icon: "👩‍🏫", label: "Giáo Viên",     value: "48",     change: "+2 tháng này",   color: "linear-gradient(135deg,#60a5fa,#8b5cf6)" },
  { icon: "💰", label: "Học Phí Thu",    value: "3.2 tỷ", change: "Tháng 5/2026",   color: "linear-gradient(135deg,#fb923c,#ec4899)" },
  { icon: "📝", label: "Đăng Ký Mới",   value: "24",     change: "Chờ xét duyệt",  color: "linear-gradient(135deg,#facc15,#f97316)" },
];
const RECENT_STUDENTS = [
  { name: "Nguyễn Bảo Châu",  class: "Lớp Chồi A",  date: "10/05/2026", status: "active"  },
  { name: "Trần Minh Khôi",   class: "Lớp Mầm B",   date: "09/05/2026", status: "active"  },
  { name: "Lê Thu Hà",        class: "Lớp Lá A",    date: "08/05/2026", status: "pending" },
  { name: "Phạm Gia Bảo",     class: "Lớp Nhà Trẻ", date: "07/05/2026", status: "active"  },
  { name: "Hoàng Anh Thư",    class: "Lớp Chồi B",  date: "06/05/2026", status: "pending" },
];

// ─── Website sub-sections ──────────────────────────────────────────────────────
const WEB_SECTIONS = [
  { id: "hero",           label: "🔝 Hero"            },
  { id: "about",          label: "ℹ️ About Hero"       },
  { id: "about_story",    label: "📖 Hành Trình"       },
  { id: "about_stats",    label: "📊 Stats"            },
  { id: "about_timeline", label: "🗓️ Timeline"         },
  { id: "about_values",   label: "💚 Giá Trị"          },
  { id: "about_team",     label: "👩‍🏫 Team"             },
  { id: "programs",       label: "📚 Chương Trình"     },
  { id: "gallery",        label: "🖼️ Thư Viện Ảnh"    },
  { id: "news",           label: "📰 Tin Tức"          },
];

// Sections dùng bảng DB riêng
const TABLE_SECTIONS = [
  "about_stats","about_timeline","about_values","about_team",
  "programs","gallery","news",
];

// ─── Empty form defaults ───────────────────────────────────────────────────────
const EMPTY_WEBSITE  = { title: "", content: "", image_url: "" };
const EMPTY_STAT     = { title: "", description: "", icon: "graduation" };
const EMPTY_TIMELINE = { year: "", description: "" };
const EMPTY_VALUE    = { title: "", description: "", icon: "heart" };
const EMPTY_TEAM     = { name: "", role: "", emoji: "", experience: "" };
const EMPTY_PROGRAM  = { name: "", age: "", emoji: "", color: "#4e8b5f", fee: "", schedule: "", features: "" };
const EMPTY_GALLERY  = { image_url: "", caption: "" };
const EMPTY_NEWS     = { title: "", summary: "", image_url: "", date: "" };
const EMPTY_STUDENT  = { full_name: "", age: "", class_name: "", parent_name: "", phone: "" };
const EMPTY_TEACHER  = { full_name: "", subject: "", experience: "", phone: "", salary: "" };
const EMPTY_FINANCE  = { student_name: "", class_name: "", amount: "" };

const cardStyle = {
  display: "flex", justifyContent: "space-between", alignItems: "center",
  padding: "12px 16px", background: "#f0faf0", borderRadius: "10px",
  border: "1px solid #c8e6c9", marginBottom: "8px",
};

// ══════════════════════════════════════════════════════════════════════════════
export default function Admin() {
  const navigate = useNavigate();

  // ─── Auth ──────────────────────────────────────────────────────────────────
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.auth.getSession()
      .then(({ data: { session } }) => { if (!session) navigate("/login"); else setLoading(false); })
      .catch(() => navigate("/login"));
  }, [navigate]);

  // ─── Navigation ────────────────────────────────────────────────────────────
  const [tab, setTab]               = useState("dashboard");
  const [subSection, setSubSection] = useState("hero");

  // ─── site_settings state ───────────────────────────────────────────────────
  const [websiteData, setWebsiteData] = useState(EMPTY_WEBSITE);
  const [updatingWeb, setUpdatingWeb] = useState(false);

  useEffect(() => {
    if (tab !== "website" || TABLE_SECTIONS.includes(subSection)) return;
    (async () => {
      const { data } = await supabase.from("site_settings").select("*")
        .eq("section", subSection).maybeSingle();
      setWebsiteData(data
        ? { title: data.title || "", content: data.content || "", image_url: data.image_url || "" }
        : EMPTY_WEBSITE);
    })();
  }, [tab, subSection]);

  const handleUpdateWebsite = async (e) => {
    e.preventDefault();
    setUpdatingWeb(true);
    try {
      const { error } = await supabase.from("site_settings").upsert(
        { section: subSection, ...websiteData }, { onConflict: "section" }
      );
      if (error) alert("❌ " + error.message);
      else alert(`✅ Đã lưu [${subSection.toUpperCase()}]`);
    } catch { alert("❌ Lỗi hệ thống"); }
    finally { setUpdatingWeb(false); }
  };

  // ─── About Stats ───────────────────────────────────────────────────────────
  const [stats,    setStats]    = useState([]);
  const [statForm, setStatForm] = useState(EMPTY_STAT);
  const fetchStats = useCallback(async () => {
    const { data } = await supabase.from("about_stats").select("*").order("id");
    setStats(data || []);
  }, []);
  const addStat = async () => {
    if (!statForm.title) return;
    const { error } = await supabase.from("about_stats").insert(statForm);
    if (!error) { setStatForm(EMPTY_STAT); await fetchStats(); } else alert("❌ " + error.message);
  };
  const deleteStat = async (id) => {
    if (!window.confirm("Xóa?")) return;
    await supabase.from("about_stats").delete().eq("id", id); await fetchStats();
  };

  // ─── Timeline ──────────────────────────────────────────────────────────────
  const [timeline,     setTimeline]     = useState([]);
  const [timelineForm, setTimelineForm] = useState(EMPTY_TIMELINE);
  const fetchTimeline = useCallback(async () => {
    const { data } = await supabase.from("about_timeline").select("*").order("year");
    setTimeline(data || []);
  }, []);
  const addTimeline = async () => {
    if (!timelineForm.year) return;
    const { error } = await supabase.from("about_timeline").insert(timelineForm);
    if (!error) { setTimelineForm(EMPTY_TIMELINE); await fetchTimeline(); } else alert("❌ " + error.message);
  };
  const deleteTimeline = async (id) => {
    if (!window.confirm("Xóa?")) return;
    await supabase.from("about_timeline").delete().eq("id", id); await fetchTimeline();
  };

  // ─── Values ────────────────────────────────────────────────────────────────
  const [values,    setValues]    = useState([]);
  const [valueForm, setValueForm] = useState(EMPTY_VALUE);
  const fetchValues = useCallback(async () => {
    const { data } = await supabase.from("about_values").select("*").order("id");
    setValues(data || []);
  }, []);
  const addValue = async () => {
    if (!valueForm.title) return;
    const { error } = await supabase.from("about_values").insert(valueForm);
    if (!error) { setValueForm(EMPTY_VALUE); await fetchValues(); } else alert("❌ " + error.message);
  };
  const deleteValue = async (id) => {
    if (!window.confirm("Xóa?")) return;
    await supabase.from("about_values").delete().eq("id", id); await fetchValues();
  };

  // ─── Team ──────────────────────────────────────────────────────────────────
  const [teamMembers, setTeamMembers] = useState([]);
  const [teamForm,    setTeamForm]    = useState(EMPTY_TEAM);
  const fetchTeamMembers = useCallback(async () => {
    const { data, error } = await supabase.from("team").select("*").order("id");
    if (!error) setTeamMembers(data || []);
  }, []);
  const addTeam = async () => {
    if (!teamForm.name) return;
    const { error } = await supabase.from("team").insert(teamForm);
    if (!error) { setTeamForm(EMPTY_TEAM); await fetchTeamMembers(); } else alert("❌ " + error.message);
  };
  const deleteTeam = async (id) => {
    if (!window.confirm("Xóa?")) return;
    await supabase.from("team").delete().eq("id", id); await fetchTeamMembers();
  };

  // ─── Programs ──────────────────────────────────────────────────────────────
  const [programs,    setPrograms]    = useState([]);
  const [programForm, setProgramForm] = useState(EMPTY_PROGRAM);
  const fetchPrograms = useCallback(async () => {
    const { data } = await supabase.from("programs").select("*").order("id");
    setPrograms(data || []);
  }, []);
  const addProgram = async () => {
    if (!programForm.name) return;
    const payload = {
      ...programForm,
      features: programForm.features, // lưu dạng string, tách bằng |
    };
    const { error } = await supabase.from("programs").insert(payload);
    if (!error) { setProgramForm(EMPTY_PROGRAM); await fetchPrograms(); } else alert("❌ " + error.message);
  };
  const deleteProgram = async (id) => {
    if (!window.confirm("Xóa chương trình này?")) return;
    await supabase.from("programs").delete().eq("id", id); await fetchPrograms();
  };

  // ─── Gallery ───────────────────────────────────────────────────────────────
  const [gallery,       setGallery]       = useState([]);
  const [galleryForm,   setGalleryForm]   = useState(EMPTY_GALLERY);
  const [uploading,     setUploading]     = useState(false);
  const [uploadPreview, setUploadPreview] = useState("");

  const fetchGallery = useCallback(async () => {
    const { data } = await supabase.from("gallery").select("*").order("id", { ascending: false });
    setGallery(data || []);
  }, []);

  // Upload ảnh lên Supabase Storage
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate
    if (!file.type.startsWith("image/")) { alert("❌ Chỉ chấp nhận file ảnh!"); return; }
    if (file.size > 5 * 1024 * 1024)    { alert("❌ Ảnh tối đa 5MB!"); return; }

    // Preview ngay lập tức
    const reader = new FileReader();
    reader.onload = (ev) => setUploadPreview(ev.target.result);
    reader.readAsDataURL(file);

    setUploading(true);
    try {
      const ext      = file.name.split(".").pop();
      const filename = `gallery/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;

      const { error: upErr } = await supabase.storage
        .from("images")
        .upload(filename, file, { cacheControl: "3600", upsert: false });

      if (upErr) {
        // Nếu bucket chưa tồn tại, thông báo rõ
        if (upErr.message.includes("Bucket not found") || upErr.message.includes("bucket")) {
          alert("❌ Chưa có bucket 'images' trong Supabase Storage.\n\nVào Supabase → Storage → New bucket → Tên: images → Public: ✅ bật → Create");
        } else {
          alert("❌ Upload lỗi: " + upErr.message);
        }
        setUploading(false);
        return;
      }

      // Lấy public URL
      const { data: urlData } = supabase.storage.from("images").getPublicUrl(filename);
      setGalleryForm(prev => ({ ...prev, image_url: urlData.publicUrl }));
      setUploadPreview(urlData.publicUrl);
    } catch (err) {
      alert("❌ Lỗi upload: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  const addGallery = async () => {
    if (!galleryForm.image_url) { alert("❌ Chưa có URL ảnh! Hãy upload hoặc nhập URL."); return; }
    const { error } = await supabase.from("gallery").insert(galleryForm);
    if (!error) {
      setGalleryForm(EMPTY_GALLERY);
      setUploadPreview("");
      await fetchGallery();
    } else alert("❌ " + error.message);
  };

  const deleteGallery = async (id) => {
    if (!window.confirm("Xóa ảnh này?")) return;
    await supabase.from("gallery").delete().eq("id", id); await fetchGallery();
  };

  // ─── News ──────────────────────────────────────────────────────────────────
  const [newsList, setNewsList]   = useState([]);
  const [newsForm, setNewsForm]   = useState(EMPTY_NEWS);
  const fetchNews = useCallback(async () => {
    const { data } = await supabase.from("news").select("*").order("id", { ascending: false });
    setNewsList(data || []);
  }, []);
  const addNews = async () => {
    if (!newsForm.title) return;
    const { error } = await supabase.from("news").insert(newsForm);
    if (!error) { setNewsForm(EMPTY_NEWS); await fetchNews(); } else alert("❌ " + error.message);
  };
  const deleteNews = async (id) => {
    if (!window.confirm("Xóa tin tức này?")) return;
    await supabase.from("news").delete().eq("id", id); await fetchNews();
  };

  // ─── Students ──────────────────────────────────────────────────────────────
  const [students,    setStudents]    = useState([]);
  const [studentForm, setStudentForm] = useState(EMPTY_STUDENT);
  const fetchStudents = useCallback(async () => {
    const { data } = await supabase.from("students").select("*").order("id", { ascending: false });
    setStudents(data || []);
  }, []);
  const addStudent = async () => {
    if (!studentForm.full_name) return;
    const { error } = await supabase.from("students").insert(studentForm);
    if (!error) { await fetchStudents(); setStudentForm(EMPTY_STUDENT); } else alert("❌ " + error.message);
  };
  const deleteStudent = async (id) => {
    if (!window.confirm("Xóa học sinh này?")) return;
    await supabase.from("students").delete().eq("id", id); await fetchStudents();
  };

  // ─── Teachers ──────────────────────────────────────────────────────────────
  const [teachers,    setTeachers]    = useState([]);
  const [teacherForm, setTeacherForm] = useState(EMPTY_TEACHER);
  const fetchTeachers = useCallback(async () => {
    const { data } = await supabase.from("teachers").select("*").order("id", { ascending: false });
    setTeachers(data || []);
  }, []);
  const addTeacher = async () => {
    if (!teacherForm.full_name) return;
    const { error } = await supabase.from("teachers").insert(teacherForm);
    if (!error) { await fetchTeachers(); setTeacherForm(EMPTY_TEACHER); } else alert("❌ " + error.message);
  };
  const deleteTeacher = async (id) => {
    if (!window.confirm("Xóa giáo viên này?")) return;
    await supabase.from("teachers").delete().eq("id", id); await fetchTeachers();
  };

  // ─── Finance ───────────────────────────────────────────────────────────────
  const [financeData, setFinanceData] = useState([]);
  const [financeForm, setFinanceForm] = useState(EMPTY_FINANCE);
  const fetchFinance = useCallback(async () => {
    const { data } = await supabase.from("tuition").select("*").order("id", { ascending: false });
    setFinanceData(data || []);
  }, []);
  const addFinance = async () => {
    if (!financeForm.student_name) return;
    const { error } = await supabase.from("tuition").insert({ ...financeForm, payment_status: "pending" });
    if (!error) { await fetchFinance(); setFinanceForm(EMPTY_FINANCE); } else alert("❌ " + error.message);
  };
  const deleteFinance = async (id) => {
    if (!window.confirm("Xóa khoản học phí này?")) return;
    await supabase.from("tuition").delete().eq("id", id); await fetchFinance();
  };
  const togglePaymentStatus = async (id, current) => {
    await supabase.from("tuition").update({ payment_status: current === "paid" ? "pending" : "paid" }).eq("id", id);
    await fetchFinance();
  };

  // ─── Fetch on tab/section change ───────────────────────────────────────────
  useEffect(() => {
    if (tab === "students") fetchStudents();
    if (tab === "teachers") fetchTeachers();
    if (tab === "finance")  fetchFinance();
    if (tab === "website") {
      if (subSection === "about_stats")    fetchStats();
      if (subSection === "about_timeline") fetchTimeline();
      if (subSection === "about_values")   fetchValues();
      if (subSection === "about_team")     fetchTeamMembers();
      if (subSection === "programs")       fetchPrograms();
      if (subSection === "gallery")        fetchGallery();
      if (subSection === "news")           fetchNews();
    }
  }, [tab, subSection,
      fetchStudents, fetchTeachers, fetchFinance,
      fetchStats, fetchTimeline, fetchValues, fetchTeamMembers,
      fetchPrograms, fetchGallery, fetchNews]);

  // ──────────────────────────────────────────────────────────────────────────
  if (loading) return (
    <div style={{ padding:"50px", textAlign:"center", fontWeight:"bold", color:"#4e8b5f" }}>
      🔒 Đang kiểm tra quyền truy cập...
    </div>
  );

  // ─── UI helpers ────────────────────────────────────────────────────────────
  const SubBtn = ({ id, label, active, onClick }) => (
    <button type="button" onClick={onClick} style={{
      padding:"8px 14px", borderRadius:"8px", border:"none",
      fontWeight:"bold", fontSize:"13px", cursor:"pointer", whiteSpace:"nowrap",
      background: active ? "#4e8b5f" : "#e8f5e3",
      color: active ? "#fff" : "#4e8b5f",
    }}>{label}</button>
  );

  const Field = ({ label, children }) => (
    <div className="admin-form-group">
      <label style={{ fontWeight:"bold", fontSize:"13px", color:"#2d3a2e", display:"block", marginBottom:"6px" }}>{label}</label>
      {children}
    </div>
  );

  // ─── site_settings form ────────────────────────────────────────────────────
  const renderSiteSettingsForm = () => {
    const labels = {
      hero:        { title:"Tiêu đề Banner",     content:"Mô tả ngắn"                              },
      about:       { title:"Tiêu đề Hero About", content:"Đoạn mô tả giới thiệu"                   },
      about_story: { title:"Tiêu đề Hành Trình", content:"Mô tả bên trái — ngăn 2 đoạn bằng dấu |" },
    };
    const lb = labels[subSection] || { title:"Tiêu đề", content:"Nội dung" };
    return (
      <form onSubmit={handleUpdateWebsite}>
        <Field label={`🌟 ${lb.title}`}>
          <input type="text" required className="admin-form-input"
            value={websiteData.title}
            onChange={(e) => setWebsiteData({ ...websiteData, title: e.target.value })} />
        </Field>
        <Field label={`📝 ${lb.content}`}>
          {subSection === "about_story" && (
            <p style={{ fontSize:"12px", color:"#8a9e8b", margin:"0 0 6px" }}>
              💡 2 đoạn ngăn cách bằng <b>|</b> — VD: <i>Đoạn 1...|Đoạn 2...</i>
            </p>
          )}
          <textarea rows="5" required className="admin-form-input"
            value={websiteData.content}
            onChange={(e) => setWebsiteData({ ...websiteData, content: e.target.value })} />
        </Field>
        <Field label="🖼️ URL Ảnh (tuỳ chọn)">
          <input type="text" className="admin-form-input" placeholder="https://..."
            value={websiteData.image_url}
            onChange={(e) => setWebsiteData({ ...websiteData, image_url: e.target.value })} />
        </Field>
        {websiteData.image_url && (
          <img src={websiteData.image_url} alt="preview"
            style={{ maxWidth:"100%", maxHeight:"200px", borderRadius:"8px", objectFit:"cover", marginBottom:"16px" }}
            onError={(e) => { e.target.style.display="none"; }} />
        )}
        <button type="submit" className="btn-submit" disabled={updatingWeb}>
          {updatingWeb ? "⏳ Đang lưu..." : `💾 Lưu [${subSection.toUpperCase()}]`}
        </button>
      </form>
    );
  };

  // ─── About Stats ───────────────────────────────────────────────────────────
  const renderAboutStats = () => (
    <div>
      <h3 style={{ marginBottom:"16px" }}>📊 Thống Kê (Cards bên phải Hero)</h3>
      <div className="admin-form-grid">
        <input className="admin-form-input" placeholder="Tiêu đề (VD: 12+ Năm)"
          value={statForm.title} onChange={(e) => setStatForm({ ...statForm, title:e.target.value })} />
        <input className="admin-form-input" placeholder="Mô tả (VD: Kinh nghiệm giáo dục)"
          value={statForm.description} onChange={(e) => setStatForm({ ...statForm, description:e.target.value })} />
        <select className="admin-form-input" value={statForm.icon}
          onChange={(e) => setStatForm({ ...statForm, icon:e.target.value })}>
          <option value="graduation">🎓 Graduation Cap</option>
          <option value="users">👥 Users</option>
          <option value="shield">🛡️ Shield Check</option>
        </select>
      </div>
      <button className="btn-submit" onClick={addStat}>➕ Thêm</button>
      <div style={{ marginTop:"16px" }}>
        {stats.length === 0 ? <p style={{ color:"#8a9e8b" }}>Chưa có dữ liệu.</p>
          : stats.map(item => (
            <div key={item.id} style={cardStyle}>
              <div><b>{item.title}</b><p style={{ margin:"2px 0 0", fontSize:"13px", color:"#5a6e5b" }}>{item.description} · {item.icon}</p></div>
              <button className="btn-action-delete" onClick={() => deleteStat(item.id)}>Xóa</button>
            </div>
          ))}
      </div>
    </div>
  );

  // ─── Timeline ──────────────────────────────────────────────────────────────
  const renderAboutTimeline = () => (
    <div>
      <h3 style={{ marginBottom:"16px" }}>🗓️ Mốc Hành Trình</h3>
      <div className="admin-form-grid">
        <input className="admin-form-input" placeholder="Năm (VD: 2012)"
          value={timelineForm.year} onChange={(e) => setTimelineForm({ ...timelineForm, year:e.target.value })} />
        <input className="admin-form-input" placeholder="Mô tả sự kiện"
          value={timelineForm.description} onChange={(e) => setTimelineForm({ ...timelineForm, description:e.target.value })} />
      </div>
      <button className="btn-submit" onClick={addTimeline}>➕ Thêm Mốc</button>
      <div style={{ marginTop:"16px" }}>
        {timeline.length === 0 ? <p style={{ color:"#8a9e8b" }}>Chưa có mốc nào.</p>
          : timeline.map(item => (
            <div key={item.id} style={cardStyle}>
              <div><b style={{ fontSize:"18px" }}>{item.year}</b><p style={{ margin:"2px 0 0", fontSize:"13px", color:"#5a6e5b" }}>{item.description}</p></div>
              <button className="btn-action-delete" onClick={() => deleteTimeline(item.id)}>Xóa</button>
            </div>
          ))}
      </div>
    </div>
  );

  // ─── Values ────────────────────────────────────────────────────────────────
  const renderAboutValues = () => (
    <div>
      <h3 style={{ marginBottom:"16px" }}>💚 Giá Trị Cốt Lõi</h3>
      <div className="admin-form-grid">
        <input className="admin-form-input" placeholder="Tiêu đề"
          value={valueForm.title} onChange={(e) => setValueForm({ ...valueForm, title:e.target.value })} />
        <input className="admin-form-input" placeholder="Mô tả"
          value={valueForm.description} onChange={(e) => setValueForm({ ...valueForm, description:e.target.value })} />
        <select className="admin-form-input" value={valueForm.icon}
          onChange={(e) => setValueForm({ ...valueForm, icon:e.target.value })}>
          <option value="heart">❤️ Heart</option>
          <option value="sparkles">✨ Sparkles</option>
          <option value="users">👥 Users</option>
          <option value="star">⭐ Star</option>
        </select>
      </div>
      <button className="btn-submit" onClick={addValue}>➕ Thêm</button>
      <div style={{ marginTop:"16px" }}>
        {values.length === 0 ? <p style={{ color:"#8a9e8b" }}>Chưa có giá trị nào.</p>
          : values.map(item => (
            <div key={item.id} style={cardStyle}>
              <div><b>{item.title}</b><p style={{ margin:"2px 0 0", fontSize:"13px", color:"#5a6e5b" }}>{item.description} · {item.icon}</p></div>
              <button className="btn-action-delete" onClick={() => deleteValue(item.id)}>Xóa</button>
            </div>
          ))}
      </div>
    </div>
  );

  // ─── Team ──────────────────────────────────────────────────────────────────
  const renderAboutTeam = () => (
    <div>
      <h3 style={{ marginBottom:"16px" }}>👩‍🏫 Đội Ngũ</h3>
      <div style={{ background:"#f0faf0", border:"1px solid #c8e6c9", borderRadius:"8px", padding:"10px 14px", marginBottom:"16px", fontSize:"13px", color:"#2d5a3d" }}>
        💡 Emoji: nhấn <b>Win + .</b> để mở bảng emoji. VD: 👩‍💼 👨‍🏫 👩‍🏫 👩‍⚕️
      </div>
      <div className="admin-form-grid">
        <input className="admin-form-input" placeholder="Tên *" value={teamForm.name} onChange={(e) => setTeamForm({ ...teamForm, name:e.target.value })} />
        <input className="admin-form-input" placeholder="Vai trò" value={teamForm.role} onChange={(e) => setTeamForm({ ...teamForm, role:e.target.value })} />
        <input className="admin-form-input" placeholder="Emoji (VD: 👩‍💼)" value={teamForm.emoji} onChange={(e) => setTeamForm({ ...teamForm, emoji:e.target.value })} />
        <input className="admin-form-input" placeholder="Kinh nghiệm" value={teamForm.experience} onChange={(e) => setTeamForm({ ...teamForm, experience:e.target.value })} />
      </div>
      <button className="btn-submit" onClick={addTeam}>➕ Thêm Thành Viên</button>
      <div style={{ marginTop:"20px", display:"flex", flexWrap:"wrap", gap:"12px" }}>
        {teamMembers.length === 0
          ? <p style={{ color:"#8a9e8b" }}>Chưa có thành viên nào.</p>
          : teamMembers.map(item => (
            <div key={item.id} style={{ background:"#f0faf0", borderRadius:"12px", padding:"16px", minWidth:"150px", maxWidth:"180px", textAlign:"center", border:"1px solid #c8e6c9" }}>
              <div style={{ fontSize:"32px" }}>{item.emoji || "👤"}</div>
              <div style={{ fontWeight:"bold", fontSize:"13px", marginTop:"8px" }}>{item.name}</div>
              <div style={{ fontSize:"12px", color:"#5a6e5b" }}>{item.role}</div>
              <div style={{ fontSize:"11px", color:"#8a9e8b", marginTop:"4px" }}>{item.experience}</div>
              <button className="btn-action-delete" onClick={() => deleteTeam(item.id)} style={{ marginTop:"10px", fontSize:"11px", padding:"3px 10px" }}>Xóa</button>
            </div>
          ))}
      </div>
    </div>
  );

  // ─── Programs ──────────────────────────────────────────────────────────────
  const renderPrograms = () => (
    <div>
      <h3 style={{ marginBottom:"8px" }}>📚 Quản Lý Chương Trình Học</h3>
      <p style={{ fontSize:"13px", color:"#5a6e5b", marginBottom:"16px" }}>
        Mỗi chương trình là 1 lớp học (Nhà Trẻ, Mầm, Chồi, Lá...). Kỹ năng nhập cách nhau bằng <b>|</b>
      </p>
      <div className="admin-form-grid">
        <input className="admin-form-input" placeholder="Tên lớp * (VD: Lớp Mầm)"
          value={programForm.name} onChange={(e) => setProgramForm({ ...programForm, name:e.target.value })} />
        <input className="admin-form-input" placeholder="Độ tuổi (VD: 3 - 4 tuổi)"
          value={programForm.age} onChange={(e) => setProgramForm({ ...programForm, age:e.target.value })} />
        <input className="admin-form-input" placeholder="Emoji đại diện (VD: 🌱)"
          value={programForm.emoji} onChange={(e) => setProgramForm({ ...programForm, emoji:e.target.value })} />
        <input className="admin-form-input" placeholder="Màu nền (VD: #34d399)"
          value={programForm.color} onChange={(e) => setProgramForm({ ...programForm, color:e.target.value })} />
        <input className="admin-form-input" placeholder="Học phí (VD: 3.500.000 ₫/tháng)"
          value={programForm.fee} onChange={(e) => setProgramForm({ ...programForm, fee:e.target.value })} />
        <input className="admin-form-input" placeholder="Giờ học (VD: 07:30 - 17:00)"
          value={programForm.schedule} onChange={(e) => setProgramForm({ ...programForm, schedule:e.target.value })} />
        <input className="admin-form-input" placeholder="Kỹ năng (VD: Ngôn ngữ|Vận động|Âm nhạc)"
          value={programForm.features} onChange={(e) => setProgramForm({ ...programForm, features:e.target.value })} />
      </div>

      {/* Color preview */}
      {programForm.color && (
        <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"12px" }}>
          <span style={{ fontSize:"13px", color:"#5a6e5b" }}>Xem màu:</span>
          <div style={{ width:"32px", height:"32px", borderRadius:"8px", background:programForm.color, border:"1px solid #ccc" }}></div>
          <span style={{ fontSize:"12px", color:"#8a9e8b" }}>{programForm.color}</span>
        </div>
      )}

      <button className="btn-submit" onClick={addProgram}>➕ Thêm Chương Trình</button>

      <div style={{ marginTop:"20px", display:"flex", flexWrap:"wrap", gap:"14px" }}>
        {programs.length === 0
          ? <p style={{ color:"#8a9e8b" }}>Chưa có chương trình nào.</p>
          : programs.map(item => (
            <div key={item.id} style={{ background:"#f9fffe", borderRadius:"14px", padding:"18px", minWidth:"200px", maxWidth:"240px", border:"2px solid", borderColor: item.color || "#c8e6c9", position:"relative" }}>
              <div style={{ fontSize:"28px", marginBottom:"6px" }}>{item.emoji}</div>
              <b style={{ fontSize:"15px", color:"#2d3a2e" }}>{item.name}</b>
              <p style={{ fontSize:"12px", color:"#5a6e5b", margin:"4px 0" }}>👶 {item.age}</p>
              <p style={{ fontSize:"12px", color:"#5a6e5b", margin:"2px 0" }}>⏰ {item.schedule}</p>
              <p style={{ fontSize:"12px", color:"#5a6e5b", margin:"2px 0" }}>💰 {item.fee}</p>
              {item.features && (
                <div style={{ marginTop:"8px", display:"flex", flexWrap:"wrap", gap:"4px" }}>
                  {item.features.split("|").map((f, i) => (
                    <span key={i} style={{ background: item.color || "#4e8b5f", color:"#fff", borderRadius:"20px", padding:"2px 8px", fontSize:"11px" }}>{f.trim()}</span>
                  ))}
                </div>
              )}
              <button className="btn-action-delete" onClick={() => deleteProgram(item.id)} style={{ marginTop:"12px", fontSize:"11px", padding:"3px 10px" }}>Xóa</button>
            </div>
          ))}
      </div>
    </div>
  );

  // ─── Gallery renderer ──────────────────────────────────────────────────────
  const renderGallery = () => (
    <div>
      <h3 style={{ marginBottom:"16px" }}>🖼️ Quản Lý Thư Viện Ảnh</h3>

      {/* Hướng dẫn tạo bucket */}
      <div style={{ background:"#fff8e1", border:"1px solid #ffe082", borderRadius:"8px", padding:"10px 14px", marginBottom:"16px", fontSize:"13px", color:"#795548" }}>
        💡 Lần đầu dùng: vào <b>Supabase → Storage → New bucket</b> → Tên: <b>images</b> → bật <b>Public</b> → Create
      </div>

      {/* ── PHƯƠNG THỨC 1: Upload từ thiết bị ── */}
      <div style={{ background:"#f0faf0", border:"2px dashed #a5d6a7", borderRadius:"12px", padding:"20px", marginBottom:"16px", textAlign:"center" }}>
        <p style={{ fontWeight:"bold", fontSize:"14px", color:"#2d3a2e", marginBottom:"10px" }}>
          📱 Tải ảnh từ máy tính / điện thoại
        </p>
        <label style={{
          display:"inline-block", padding:"10px 24px", background:"#4e8b5f", color:"#fff",
          borderRadius:"8px", cursor:"pointer", fontWeight:"bold", fontSize:"13px",
          transition:"opacity 0.2s", opacity: uploading ? 0.6 : 1,
        }}>
          {uploading ? "⏳ Đang tải lên..." : "📂 Chọn ảnh"}
          <input
            type="file" accept="image/*" capture="environment"
            style={{ display:"none" }}
            disabled={uploading}
            onChange={handleFileUpload}
          />
        </label>
        <p style={{ fontSize:"12px", color:"#8a9e8b", marginTop:"8px" }}>
          Hỗ trợ JPG, PNG, WebP · Tối đa 5MB
        </p>
      </div>

      {/* ── PHƯƠNG THỨC 2: Nhập URL thủ công ── */}
      <div style={{ marginBottom:"12px" }}>
        <p style={{ fontSize:"13px", fontWeight:"bold", color:"#5a6e5b", marginBottom:"6px" }}>
          🔗 Hoặc nhập URL ảnh
        </p>
        <input
          className="admin-form-input"
          placeholder="https://example.com/image.jpg"
          value={galleryForm.image_url}
          onChange={(e) => {
            setGalleryForm({ ...galleryForm, image_url: e.target.value });
            setUploadPreview(e.target.value);
          }}
        />
      </div>

      {/* Chú thích */}
      <div style={{ marginBottom:"12px" }}>
        <input
          className="admin-form-input"
          placeholder="Tiêu đề / chú thích ảnh (tuỳ chọn)"
          value={galleryForm.caption}
          onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
        />
      </div>

      {/* Danh mục */}
      <div style={{ marginBottom:"16px" }}>
        <select
          className="admin-form-input"
          value={galleryForm.category || ""}
          onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
        >
          <option value="">-- Chọn danh mục (tuỳ chọn) --</option>
          <option value="Lớp Học">📚 Lớp Học</option>
          <option value="Hoạt Động">🎨 Hoạt Động</option>
          <option value="Sự Kiện">🎪 Sự Kiện</option>
          <option value="Cơ Sở Vật Chất">🏫 Cơ Sở Vật Chất</option>
        </select>
      </div>

      {/* Preview */}
      {(uploadPreview || galleryForm.image_url) && (
        <div style={{ marginBottom:"16px" }}>
          <p style={{ fontSize:"13px", color:"#5a6e5b", fontWeight:"bold", marginBottom:"8px" }}>👀 Xem trước:</p>
          <img
            src={uploadPreview || galleryForm.image_url} alt="preview"
            style={{ maxWidth:"100%", maxHeight:"200px", borderRadius:"10px", objectFit:"cover", border:"2px solid #c8e6c9" }}
            onError={(e) => { e.target.style.display="none"; }}
          />
        </div>
      )}

      <button className="btn-submit" onClick={addGallery} disabled={uploading}>
        {uploading ? "⏳ Đang tải ảnh lên..." : "💾 Lưu Ảnh Vào Thư Viện"}
      </button>

      {/* ── Danh sách ảnh đã có ── */}
      <div style={{ marginTop:"24px" }}>
        <p style={{ fontWeight:"bold", fontSize:"14px", color:"#2d3a2e", marginBottom:"12px" }}>
          📷 Ảnh đã thêm ({gallery.length})
        </p>
        {gallery.length === 0
          ? <p style={{ color:"#8a9e8b" }}>Chưa có ảnh nào.</p>
          : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(160px, 1fr))", gap:"12px" }}>
              {gallery.map(item => (
                <div key={item.id} style={{ borderRadius:"10px", overflow:"hidden", border:"1px solid #c8e6c9", background:"#fff" }}>
                  {item.image_url
                    ? <img src={item.image_url} alt={item.caption || ""}
                        style={{ width:"100%", height:"120px", objectFit:"cover", display:"block" }}
                        onError={(e) => { e.target.style.display="none"; }} />
                    : <div style={{ width:"100%", height:"120px", background:"#e8f5e3", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"32px" }}>🖼️</div>
                  }
                  <div style={{ padding:"6px 8px", background:"#f0faf0" }}>
                    {item.caption && <p style={{ fontSize:"12px", margin:"0 0 2px", color:"#2d3a2e", fontWeight:"bold" }}>{item.caption}</p>}
                    {item.category && <p style={{ fontSize:"11px", margin:0, color:"#8a9e8b" }}>{item.category}</p>}
                  </div>
                  <button className="btn-action-delete" onClick={() => deleteGallery(item.id)}
                    style={{ width:"100%", borderRadius:0, fontSize:"12px", padding:"6px" }}>
                    🗑️ Xóa
                  </button>
                </div>
              ))}
            </div>
          )
        }
      </div>
    </div>
  );

  // ─── News ──────────────────────────────────────────────────────────────────
  const renderNews = () => (
    <div>
      <h3 style={{ marginBottom:"16px" }}>📰 Quản Lý Tin Tức</h3>
      <div className="admin-form-grid">
        <input className="admin-form-input" placeholder="Tiêu đề tin * "
          value={newsForm.title} onChange={(e) => setNewsForm({ ...newsForm, title:e.target.value })} />
        <input className="admin-form-input" placeholder="Ngày đăng (VD: 10/06/2026)"
          value={newsForm.date} onChange={(e) => setNewsForm({ ...newsForm, date:e.target.value })} />
        <input className="admin-form-input" placeholder="URL ảnh bìa"
          value={newsForm.image_url} onChange={(e) => setNewsForm({ ...newsForm, image_url:e.target.value })} />
        <textarea className="admin-form-input" rows="3" placeholder="Tóm tắt nội dung tin tức..."
          value={newsForm.summary} onChange={(e) => setNewsForm({ ...newsForm, summary:e.target.value })} />
      </div>
      {newsForm.image_url && (
        <div style={{ marginBottom:"12px" }}>
          <p style={{ fontSize:"13px", color:"#5a6e5b", fontWeight:"bold" }}>👀 Xem trước ảnh bìa:</p>
          <img src={newsForm.image_url} alt="preview"
            style={{ maxHeight:"140px", borderRadius:"8px", objectFit:"cover", border:"1px solid #c8e6c9" }}
            onError={(e) => { e.target.style.display="none"; }} />
        </div>
      )}
      <button className="btn-submit" onClick={addNews}>➕ Đăng Tin</button>
      <div style={{ marginTop:"20px", display:"flex", flexDirection:"column", gap:"10px" }}>
        {newsList.length === 0
          ? <p style={{ color:"#8a9e8b" }}>Chưa có tin tức nào.</p>
          : newsList.map(item => (
            <div key={item.id} style={{ display:"flex", gap:"14px", background:"#f0faf0", borderRadius:"12px", padding:"14px", border:"1px solid #c8e6c9", alignItems:"flex-start" }}>
              {item.image_url && (
                <img src={item.image_url} alt="" style={{ width:"80px", height:"60px", borderRadius:"8px", objectFit:"cover", flexShrink:0 }}
                  onError={(e) => { e.target.style.display="none"; }} />
              )}
              <div style={{ flex:1 }}>
                <b style={{ color:"#2d3a2e", fontSize:"14px" }}>{item.title}</b>
                {item.date && <p style={{ fontSize:"12px", color:"#8a9e8b", margin:"2px 0" }}>📅 {item.date}</p>}
                {item.summary && <p style={{ fontSize:"13px", color:"#5a6e5b", margin:"4px 0 0" }}>{item.summary}</p>}
              </div>
              <button className="btn-action-delete" onClick={() => deleteNews(item.id)} style={{ flexShrink:0 }}>Xóa</button>
            </div>
          ))}
      </div>
    </div>
  );

  // ─── Website tab ───────────────────────────────────────────────────────────
  const renderWebsite = () => (
    <div className="admin-card-body">
      <div className="admin-section-header">
        <h2>🌐 Quản Lý Nội Dung Website</h2>
      </div>
      <div style={{ display:"flex", gap:"8px", marginBottom:"25px", borderBottom:"2px solid #f0faf0", paddingBottom:"12px", overflowX:"auto" }}>
        {WEB_SECTIONS.map(sec => (
          <SubBtn key={sec.id} id={sec.id} label={sec.label} active={subSection === sec.id} onClick={() => setSubSection(sec.id)} />
        ))}
      </div>
      {subSection === "about_stats"    && renderAboutStats()}
      {subSection === "about_timeline" && renderAboutTimeline()}
      {subSection === "about_values"   && renderAboutValues()}
      {subSection === "about_team"     && renderAboutTeam()}
      {subSection === "programs"       && renderPrograms()}
      {subSection === "gallery"        && renderGallery()}
      {subSection === "news"           && renderNews()}
      {!TABLE_SECTIONS.includes(subSection) && renderSiteSettingsForm()}
    </div>
  );

  // ─── Students ──────────────────────────────────────────────────────────────
  const renderStudents = () => (
    <div className="admin-card-body">
      <h2>👧 Quản Lý Học Sinh</h2>
      <div className="admin-form-grid">
        {[["Họ tên *","full_name","text"],["Tuổi","age","number"],["Lớp","class_name","text"],
          ["Phụ huynh","parent_name","text"],["SĐT","phone","tel"]].map(([ph,key,type]) => (
          <input key={key} type={type} className="admin-form-input" placeholder={ph}
            value={studentForm[key]} onChange={(e) => setStudentForm({ ...studentForm, [key]:e.target.value })} />
        ))}
      </div>
      <button className="btn-submit" onClick={addStudent}>➕ Thêm Học Sinh</button>
      <div className="admin-table-responsive" style={{ marginTop:"20px" }}>
        <table className="admin-table">
          <thead><tr><th>Họ Tên</th><th>Tuổi</th><th>Lớp</th><th>Phụ Huynh</th><th>SĐT</th><th></th></tr></thead>
          <tbody>
            {students.length === 0
              ? <tr><td colSpan={6} style={{ textAlign:"center", color:"#8a9e8b" }}>Chưa có học sinh nào.</td></tr>
              : students.map(s => (
                <tr key={s.id}>
                  <td style={{ fontWeight:"bold" }}>👧 {s.full_name}</td>
                  <td>{s.age}</td><td>{s.class_name}</td><td>{s.parent_name}</td><td>{s.phone}</td>
                  <td><button className="btn-action-delete" onClick={() => deleteStudent(s.id)}>Xóa</button></td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ─── Teachers ──────────────────────────────────────────────────────────────
  const renderTeachers = () => (
    <div className="admin-card-body">
      <h2>👩‍🏫 Quản Lý Giáo Viên</h2>
      <div className="admin-form-grid">
        {[["Họ tên *","full_name","text"],["Bộ môn","subject","text"],
          ["Kinh nghiệm","experience","text"],["SĐT","phone","tel"],["Lương (VNĐ)","salary","number"]].map(([ph,key,type]) => (
          <input key={key} type={type} className="admin-form-input" placeholder={ph}
            value={teacherForm[key]} onChange={(e) => setTeacherForm({ ...teacherForm, [key]:e.target.value })} />
        ))}
      </div>
      <button className="btn-submit" onClick={addTeacher}>➕ Thêm Giáo Viên</button>
      <div className="admin-table-responsive" style={{ marginTop:"20px" }}>
        <table className="admin-table">
          <thead><tr><th>Họ Tên</th><th>Bộ Môn</th><th>Kinh Nghiệm</th><th>SĐT</th><th>Lương</th><th></th></tr></thead>
          <tbody>
            {teachers.length === 0
              ? <tr><td colSpan={6} style={{ textAlign:"center", color:"#8a9e8b" }}>Chưa có giáo viên nào.</td></tr>
              : teachers.map(t => (
                <tr key={t.id}>
                  <td style={{ fontWeight:"bold" }}>👩‍🏫 {t.full_name}</td>
                  <td>{t.subject}</td><td>{t.experience}</td><td>{t.phone}</td>
                  <td>{t.salary ? Number(t.salary).toLocaleString("vi-VN") + " ₫" : "—"}</td>
                  <td><button className="btn-action-delete" onClick={() => deleteTeacher(t.id)}>Xóa</button></td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ─── Finance ───────────────────────────────────────────────────────────────
  const renderFinance = () => (
    <div className="admin-card-body">
      <h2>💰 Quản Lý Học Phí</h2>
      <div className="admin-form-grid">
        {[["Tên học sinh *","student_name","text"],["Lớp","class_name","text"],
          ["Số tiền (VNĐ)","amount","number"]].map(([ph,key,type]) => (
          <input key={key} type={type} className="admin-form-input" placeholder={ph}
            value={financeForm[key]} onChange={(e) => setFinanceForm({ ...financeForm, [key]:e.target.value })} />
        ))}
      </div>
      <button className="btn-submit" onClick={addFinance}>➕ Thêm Khoản Học Phí</button>
      <div className="admin-table-responsive" style={{ marginTop:"20px" }}>
        <table className="admin-table">
          <thead><tr><th>Học Sinh</th><th>Lớp</th><th>Số Tiền</th><th>Trạng Thái</th><th>Hành Động</th></tr></thead>
          <tbody>
            {financeData.length === 0
              ? <tr><td colSpan={5} style={{ textAlign:"center", color:"#8a9e8b" }}>Chưa có khoản học phí nào.</td></tr>
              : financeData.map(f => (
                <tr key={f.id}>
                  <td style={{ fontWeight:"bold" }}>💳 {f.student_name}</td>
                  <td>{f.class_name}</td>
                  <td>{f.amount ? Number(f.amount).toLocaleString("vi-VN") + " ₫" : "—"}</td>
                  <td>
                    <span className={f.payment_status === "paid" ? "badge-active" : "badge-pending"}
                      style={{ cursor:"pointer" }} onClick={() => togglePaymentStatus(f.id, f.payment_status)}>
                      {f.payment_status === "paid" ? "✅ Đã Đóng" : "⏳ Chưa Đóng"}
                    </span>
                  </td>
                  <td><button className="btn-action-delete" onClick={() => deleteFinance(f.id)}>Xóa</button></td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ─── Dashboard ─────────────────────────────────────────────────────────────
  const renderDashboard = () => (
    <>
      <div className="admin-stats-grid">
        {DASH_STATS.map((s, i) => (
          <div key={i} className="admin-stat-card">
            <div className="admin-icon-box" style={{ background:s.color }}>{s.icon}</div>
            <p className="admin-stat-label">{s.label}</p>
            <p className="admin-stat-value">{s.value}</p>
            <p className="admin-stat-change">{s.change}</p>
          </div>
        ))}
      </div>
      <div className="admin-card-body">
        <h3 style={{ margin:"0 0 15px", fontWeight:900, color:"#2d3a2e" }}>Học Sinh Mới Đăng Ký</h3>
        <div className="admin-table-responsive">
          <table className="admin-table">
            <thead><tr><th>Họ Tên</th><th>Lớp</th><th>Ngày</th><th>Trạng Thái</th><th>Hành Động</th></tr></thead>
            <tbody>
              {RECENT_STUDENTS.map((s, i) => (
                <tr key={i}>
                  <td style={{ fontWeight:"bold" }}>👧 {s.name}</td>
                  <td>{s.class}</td><td>{s.date}</td>
                  <td><span className={s.status === "active" ? "badge-active" : "badge-pending"}>
                    {s.status === "active" ? "✅ Đã Duyệt" : "⏳ Chờ Duyệt"}
                  </span></td>
                  <td>
                    <button className="btn-action-view">Xem</button>
                    <button className="btn-action-delete">Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );

  // ─── Main render ───────────────────────────────────────────────────────────
  const TAB_CONTENT = {
    dashboard: renderDashboard,
    website:   renderWebsite,
    students:  renderStudents,
    teachers:  renderTeachers,
    finance:   renderFinance,
  };

  return (
    <div className="admin-fixed-wrapper">
      <div className="admin-container">

        {/* Header */}
        <div className="admin-card-header" style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <h1 style={{ margin:0, fontSize:"24px", fontWeight:900, color:"#2d3a2e" }}>🌟 Quản Trị Hệ Thống</h1>
            <p style={{ margin:0, color:"#5a6e5b", fontSize:"14px" }}>New Hope — Bảng Điều Khiển</p>
          </div>
          <div style={{ textAlign:"right" }}>
            <span style={{ fontWeight:"bold", color:"#2d3a2e", fontSize:"14px" }}>👩‍💼 Quản lý viên</span>
            <span onClick={() => { supabase.auth.signOut(); navigate("/login"); }}
              style={{ color:"red", cursor:"pointer", marginLeft:"10px", fontSize:"12px", fontWeight:"bold" }}>
              Đăng xuất
            </span>
          </div>
        </div>

        {/* Nav Tabs */}
        <div className="admin-card-menu">
          {[
            { id:"dashboard", label:"📊 Tổng Quan"       },
            { id:"website",   label:"🌐 Quản Lý Website" },
            { id:"students",  label:"👧 Học Sinh"         },
            { id:"teachers",  label:"👩‍🏫 Giáo Viên"       },
            { id:"finance",   label:"💰 Học Phí"          },
          ].map(item => (
            <button key={item.id} onClick={() => setTab(item.id)}
              className={`admin-tab-btn ${tab === item.id ? "active" : ""}`}>
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {(TAB_CONTENT[tab] || (() => (
          <div className="admin-card-body" style={{ textAlign:"center", color:"#8a9e8b", padding:"40px" }}>
            🛠️ Đang cập nhật...
          </div>
        )))()}

      </div>
    </div>
  );
}