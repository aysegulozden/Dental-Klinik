import { useEffect, useRef } from "react";
import { KLINIK, ISTATISTIKLER, OZELLIKLER } from "../constants";
import "./Hakkimizda.css";

function Hakkimizda() {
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
      { threshold: 0.15 }
    );
    if (solRef.current) observer.observe(solRef.current);
    if (sagRef.current) observer.observe(sagRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bolum hakkimizda" id="hakkimizda">
      <div className="bolum-ic">

        {/* İSTATİSTİK BANNER */}
        <div className="hakkimizda__banner">
          {ISTATISTIKLER.map((item, index) => (
            <div key={index} className="hakkimizda__stat">
              <div className="hakkimizda__stat-sayi">{item.sayi}</div>
              <div className="hakkimizda__stat-etiket">{item.etiket}</div>
            </div>
          ))}
        </div>

        {/* İKİ KOLON */}
        <div className="hakkimizda__grid">

          {/* SOL: Görsel */}
          <div ref={solRef} className="hakkimizda__gorsel reveal">
            <div className="hakkimizda__gorsel-kart">
              <div className="hakkimizda__gorsel-ikon">🏥</div>
              <div className="hakkimizda__gorsel-yazi">Modern Klinik</div>
            </div>
            <div className="hakkimizda__deneyim-badge">
              <div style={{ fontSize: 36, fontWeight: 800, color: "var(--altin)" }}>
                {new Date().getFullYear() - parseInt(KLINIK.kurulusYili)}+
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 4 }}>
                Yıllık Deneyim
              </div>
            </div>
          </div>

          {/* SAĞ: İçerik */}
          <div ref={sagRef} className="hakkimizda__icerik reveal" style={{ transitionDelay: "0.2s" }}>
            <div className="rozet">🏆 Hakkımızda</div>
            <h2 className="bolum-baslik" style={{ textAlign: "left", marginBottom: 20 }}>
              {KLINIK.kurulusYili}'ten Beri<br />
              <span>Gülüşünüzü</span> Güzelleştiriyoruz
            </h2>
            <p style={{ fontSize: 16, color: "var(--yazi-mid)", lineHeight: 1.85, marginBottom: 32 }}>
              Kliniğimiz, hasta memnuniyetini her şeyin önünde tutarak modern diş
              hekimliği anlayışıyla hizmet vermektedir. Deneyimli kadromuz ve ileri
              teknoloji ekipmanlarımızla her zaman yanınızdayız.
            </p>

            {/* Özellikler listesi */}
            <div className="hakkimizda__ozellikler">
              {OZELLIKLER.map((ozellik, index) => (
                <div key={index} className="hakkimizda__ozellik">
                  <div className="hakkimizda__ozellik-ikon">✓</div>
                  <span>{ozellik}</span>
                </div>
              ))}
            </div>

            <button
              className="btn-birincil"
              style={{ marginTop: 32 }}
              onClick={() => window.location.href = KLINIK.telefonHref}
            >
              📅 Hemen Randevu Al
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hakkimizda;
