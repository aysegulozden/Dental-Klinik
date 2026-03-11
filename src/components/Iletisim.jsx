import { useEffect, useRef } from "react";
import { KLINIK } from "../constants";
import "./Iletisim.css";

// İletişim kartı bileşeni — her bir iletişim öğesi için
function IletisimKarti({ ikon, etiket, deger, hint, onClick, ozelStil }) {
  return (
    <button className={`iletisim-karti ${ozelStil || ""}`} onClick={onClick}>
      <div className="iletisim-karti__ikon">{ikon}</div>
      <div className="iletisim-karti__icerik">
        <div className="iletisim-karti__etiket">{etiket}</div>
        <div className="iletisim-karti__deger">{deger}</div>
        {hint && <div className="iletisim-karti__hint">{hint}</div>}
      </div>
      <div className="iletisim-karti__ok">→</div>
    </button>
  );
}

function Iletisim() {
  const solRef = useRef(null);
  const sagRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("gorunen");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (solRef.current) observer.observe(solRef.current);
    if (sagRef.current) observer.observe(sagRef.current);
    return () => observer.disconnect();
  }, []);

  const handleTelefon = () => {
    window.location.href = KLINIK.telefonHref;
  };

  const handleHarita = () => {
    window.open(KLINIK.haritaUrl, "_blank");
  };

  const handleWhatsapp = () => {
    window.open(KLINIK.whatsapp, "_blank");
  };

  const handleEmail = () => {
    window.location.href = `mailto:${KLINIK.email}`;
  };

  return (
    <section className="bolum iletisim" id="iletisim">
      <div className="bolum-ic">
        <div className="bolum-baslik-wrap">
          <div className="rozet">📍 Bize Ulaşın</div>
          <h2 className="bolum-baslik">
            <span>Randevu</span> Alın
          </h2>
          <p className="bolum-aciklama">
            Sizi kliniğimizde ağırlamaktan memnuniyet duyarız.
            Aşağıdaki kanallardan bize ulaşabilirsiniz.
          </p>
        </div>

        <div className="iletisim__grid">

          {/* SOL: İletişim kartları */}
          <div ref={solRef} className="iletisim__kartlar reveal">

            {/* Telefon — tıklayınca arama başlar */}
            <IletisimKarti
              ikon="📞"
              etiket="TELEFON"
              deger={KLINIK.telefon}
              hint="Tıklayarak hemen arayın"
              onClick={handleTelefon}
            />

            {/* Adres — tıklayınca harita açılır */}
            <IletisimKarti
              ikon="📍"
              etiket="ADRES"
              deger={KLINIK.adres}
              hint="Google Haritalar'da göster →"
              onClick={handleHarita}
            />

            {/* Çalışma saatleri */}
            <div className="iletisim-karti iletisim-karti--saat" style={{ cursor: "default" }}>
              <div className="iletisim-karti__ikon">🕐</div>
              <div className="iletisim-karti__icerik">
                <div className="iletisim-karti__etiket">ÇALIŞMA SAATLERİ</div>
                <div className="iletisim-karti__deger">{KLINIK.calisma.haftaici}</div>
                <div className="iletisim-karti__hint">{KLINIK.calisma.cumartesi}</div>
                <div className="iletisim-karti__hint" style={{ color: "#ef4444" }}>
                  {KLINIK.calisma.pazar}
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <IletisimKarti
              ikon="💬"
              etiket="WHATSAPP"
              deger="WhatsApp'tan Yazın"
              hint="Hızlı randevu ve bilgi için"
              onClick={handleWhatsapp}
              ozelStil="iletisim-karti--whatsapp"
            />

            {/* Email */}
            <IletisimKarti
              ikon="✉️"
              etiket="E-POSTA"
              deger={KLINIK.email}
              hint="Mesaj gönderin"
              onClick={handleEmail}
            />
          </div>

          {/* SAĞ: Harita butonu */}
          <div ref={sagRef} className="iletisim__harita reveal" style={{ transitionDelay: "0.2s" }}>
            <button className="harita-btn" onClick={handleHarita}>
              <div className="harita-btn__ic">
                <div className="harita-btn__ikon">🗺️</div>
                <div className="harita-btn__sehir">{KLINIK.adres}</div>
                <div className="harita-btn__ac">
                  📍 Google Haritalar'da Aç
                </div>
                <div className="harita-btn__etiket">Konumu Göster →</div>
              </div>
            </button>

            {/* Hızlı iletişim */}
            <div className="iletisim__hizli">
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--yazi-mid)", marginBottom: 16 }}>
                Hızlı İletişim
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button className="btn-birincil" onClick={handleTelefon} style={{ flex: 1, justifyContent: "center" }}>
                  📞 Ara
                </button>
                <button className="btn-ikincil" onClick={handleWhatsapp} style={{ flex: 1, justifyContent: "center" }}>
                  💬 Yaz
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* WhatsApp sabit butonu */}
      <button
        className="whatsapp-fab"
        onClick={handleWhatsapp}
        title="WhatsApp'tan Yaz"
        aria-label="WhatsApp ile iletişime geç"
      >
        💬
      </button>
    </section>
  );
}

export default Iletisim;
