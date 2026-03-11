import { KLINIK, HIZMETLER } from "../constants";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__ic">
        <div className="footer__ust">

          {/* Logo & Açıklama */}
          <div className="footer__marka">
            <div className="footer__logo">
              <div className="footer__logo-ikon">🦷</div>
              <div className="footer__logo-ad">{KLINIK.ad}</div>
            </div>
            <p className="footer__aciklama">
              {KLINIK.kurulusYili}'ten beri İstanbul'da güvenilir ve modern diş
              sağlığı hizmetleri sunuyoruz.
            </p>
          </div>

          {/* Hizmetler */}
          <div>
            <div className="footer__baslik">Hizmetler</div>
            {HIZMETLER.slice(0, 4).map((h) => (
              <div key={h.id} className="footer__link">{h.baslik}</div>
            ))}
          </div>

          {/* İletişim */}
          <div>
            <div className="footer__baslik">İletişim</div>
            <a href={KLINIK.telefonHref} className="footer__link">{KLINIK.telefon}</a>
            <div
              className="footer__link"
              onClick={() => window.open(KLINIK.haritaUrl, "_blank")}
              style={{ cursor: "pointer" }}
            >
              {KLINIK.adres}
            </div>
            <a href={`mailto:${KLINIK.email}`} className="footer__link">{KLINIK.email}</a>
          </div>

          {/* Çalışma saatleri */}
          <div>
            <div className="footer__baslik">Çalışma Saatleri</div>
            <div className="footer__saat">{KLINIK.calisma.haftaici}</div>
            <div className="footer__saat">{KLINIK.calisma.cumartesi}</div>
            <div className="footer__saat" style={{ color: "#ef4444" }}>{KLINIK.calisma.pazar}</div>
          </div>

        </div>

        {/* Alt çizgi */}
        <div className="footer__alt">
          <div>© {new Date().getFullYear()} {KLINIK.ad}. Tüm hakları saklıdır.</div>
          <div style={{ color: "var(--altin)", fontSize: 13 }}>
            Tasarım: ByAyse Studio ✦
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
