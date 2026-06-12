import { useState, useEffect } from "react"
import { Link, NavLink } from "react-router-dom"

const C = {
  cream: "#F8F2E6",
  beige: "#E2CEAE",
  brown: "#8B5E3C",
  brownDark: "#5C3D1E",
  brownPale: "#C49A6C",
  green: "#5A8A5A",
  greenDark: "#3D6B3D",
  greenPale: "#EAF3EA",
  white: "#FFFDF8",
}

const links = [
  { name: "Trang Chủ", path: "/" },
  { name: "Giới Thiệu", path: "/about" },
  { name: "Chương Trình", path: "/programs" },
  { name: "Thư Viện Ảnh", path: "/gallery" },
  { name: "Tin Tức", path: "/news" },
  { name: "Liên Hệ", path: "/contact" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])

  const navStyle = {
    position: "fixed", top: 0, left: 0, width: "100%", zIndex: 1000,
    transition: "all 0.45s ease",
    background: scrolled ? "rgba(248,242,230,0.92)" : "rgba(248,242,230,0.4)",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    borderBottom: scrolled ? `1px solid ${C.beige}` : "1px solid transparent",
    boxShadow: scrolled ? "0 4px 28px rgba(91,62,28,0.10)" : "none",
  }

  const logoStyle = {
    display: "flex", alignItems: "center", gap: "10px",
    textDecoration: "none",
  }

  const logoIcon = {
    width: 42, height: 42, borderRadius: 14,
    background: `linear-gradient(135deg, ${C.brownDark}, ${C.brown})`,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 20, boxShadow: "0 4px 16px rgba(91,62,28,0.3)",
    transition: "transform .3s ease",
  }

  return (
    <nav style={navStyle}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>

        {/* Logo */}
        <Link to="/" style={logoStyle}>
          <div style={logoIcon}>🌿</div>
          <div>
            <div style={{ fontFamily: "'Dancing Script', cursive", fontSize: 22, color: C.brownDark, lineHeight: 1.1 }}>
              New Hope <span style={{ color: C.green }}>Hy vọng mới</span>
            </div>
            <div style={{ fontSize: 10, color: C.brownPale, fontWeight: 600, letterSpacing: "0.06em" }}>TRƯỜNG MẦM NON SONG NGỮ</div>
          </div>
        </Link>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 4 }} className="desktop-nav">
          {links.map((l, i) => (
            <NavLink key={i} to={l.path} style={({ isActive }) => ({
              padding: "8px 14px", borderRadius: 12, textDecoration: "none",
              fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 14.5,
              transition: "all .25s ease",
              color: isActive ? C.greenDark : C.brownDark,
              background: isActive ? C.greenPale : "transparent",
            })}>
              {l.name}
            </NavLink>
          ))}
        </div>

        {/* CTA */}
<div
  className="desktop-nav"
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
  }}
>
  <Link
    to="/admin"
    style={{
      padding: "10px 18px",
      borderRadius: "12px",
      textDecoration: "none",
      background: "#5A8A5A",
      color: "#fff",
      fontWeight: 700,
      fontSize: "14px",
      transition: "0.3s",
    }}
  >
    🔐 Admin
  </Link>

  <Link
    to="/contact"
    className="btn btn-green"
    style={{
      fontSize: 14,
      padding: "10px 22px",
    }}
  >
    ✨ Đăng Ký Học
  </Link>
</div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="mobile-nav"
          style={{
            width: 42, height: 42, borderRadius: 12, border: "none", cursor: "pointer",
            background: C.greenPale, color: C.greenDark, fontSize: 22,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      <div style={{
        overflow: "hidden", transition: "max-height 0.45s ease, opacity 0.3s ease",
        maxHeight: open ? 500 : 0, opacity: open ? 1 : 0,
        background: "rgba(248,242,230,0.97)", borderTop: `1px solid ${C.beige}`,
      }}>
        <div style={{ padding: "16px 28px 24px", display: "flex", flexDirection: "column", gap: 6 }}>
          {links.map((l, i) => (
            <NavLink key={i} to={l.path} onClick={() => setOpen(false)} style={({ isActive }) => ({
              padding: "12px 16px", borderRadius: 14, textDecoration: "none",
              fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 16,
              color: isActive ? C.greenDark : C.brownDark,
              background: isActive ? C.greenPale : "transparent",
              transition: "all .2s ease",
            })}>
              {l.name}
            </NavLink>
          ))}
<Link
  to="/admin"
  onClick={() => setOpen(false)}
  style={{
    padding: "12px 16px",
    borderRadius: "14px",
    textDecoration: "none",
    background: "#5A8A5A",
    color: "#fff",
    fontWeight: 700,
    textAlign: "center",
  }}
>
  🔐 Đăng Nhập Admin
</Link>

<Link
  to="/contact"
  onClick={() => setOpen(false)}
  className="btn btn-green"
  style={{
    marginTop: 8,
    justifyContent: "center",
  }}
>
  ✨ Đăng Ký Học
</Link>
        </div>
      </div>

      <style>{`
        @media(min-width:768px){ .desktop-nav{display:flex!important} .mobile-nav{display:none!important} }
        @media(max-width:767px){ .desktop-nav{display:none!important} .mobile-nav{display:flex!important} }
      `}</style>
    </nav>
  )
}