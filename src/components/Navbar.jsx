import { useState, useEffect } from "react";
import { KLINIK } from "../constants";
import "./Navbar.css";

const LINKLER = [
  { etiket: "Ana Sayfa",   href: "#hero" },
  { etiket: "Hizmetler",   href: "#hizmetler" },
  { etiket: "Hakkımızda",  href: "#hakkimizda" },
  { etiket: "Yorumlar",    href: "#yorumlar" },
  { etiket: "İletişim",    href: "#iletisim" },
];

function Navbar() {
  const [kaydirildimi, setKaydirildimi] = useState(false);
  const [menuAcik, setMenuAcik] = useState(false);

  // Sayfa kaydırılınca navbar stilini değiştir
  useEffect(() => {
    const handleScroll = () => {
      setKaydirildimi(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleRandevu = () => {
    window.location.href = KLINIK.telefonHref;
  };

  return (
    <nav className={`navbar ${kaydirildimi ? "navbar--kaydirilan" : ""}`}>
      <div className="navbar__ic">

        {/* LOGO */}
        <div className="navbar__logo">
          <div className="navbar__logo-ikon">🦷</div>
          <div>
            <div className="navbar__logo-ad">{KLINIK.ad}</div>
            <div className="navbar__logo-alt">Diş Polikliniği</div>
          </div>
        </div>

  
        <div className="navbar__linkler">
          {LINKLER.map((link) => (
            <a key={link.etiket} href={link.href} className="navbar__link">
              {link.etiket}
            </a>
          ))}
          <button className="btn-birincil" onClick={handleRandevu} style={{ padding: "10px 22px", fontSize: "14px" }}>
            📅 Randevu Al
          </button>
        </div>

        {/* MOBİL MENU BUTONU */}
        <button
          className="navbar__hamburger"
          onClick={() => setMenuAcik(!menuAcik)}
          aria-label="Menüyü aç"
        >
          {menuAcik ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBİL MENU */}
      {menuAcik && (
        <div className="navbar__mobil-menu">
          {LINKLER.map((link) => (
            <a
              key={link.etiket}
              href={link.href}
              className="navbar__mobil-link"
              onClick={() => setMenuAcik(false)}
            >
              {link.etiket}
            </a>
          ))}
          <button className="btn-birincil" onClick={handleRandevu} style={{ width: "100%", justifyContent: "center" }}>
            📅 Randevu Al
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
