import { useEffect, useRef } from "react";
import { HIZMETLER } from "../constants";
import "./Hizmetler.css";

// Tek bir hizmet kartı — ayrı component olarak yazmak iyi pratik
function HizmetKarti({ hizmet, gecikme }) {
  const kartRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("gorunen");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    if (kartRef.current) observer.observe(kartRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={kartRef}
      className="hizmet-karti reveal"
      style={{ transitionDelay: `${gecikme}s` }}
    >
      <div className="hizmet-karti__ikon">{hizmet.icon}</div>
      <h3 className="hizmet-karti__baslik">{hizmet.baslik}</h3>
      <p className="hizmet-karti__aciklama">{hizmet.aciklama}</p>
      <div className="hizmet-karti__link">Detaylı Bilgi →</div>
    </div>
  );
}

function Hizmetler() {
  return (
    <section className="bolum hizmetler" id="hizmetler">
      <div className="bolum-ic">
        <div className="bolum-baslik-wrap">
          <div className="rozet">🦷 Hizmetlerimiz</div>
          <h2 className="bolum-baslik">
            Kapsamlı <span>Diş Sağlığı</span> Hizmetleri
          </h2>
          <p className="bolum-aciklama">
            En son teknoloji ile donatılmış kliniğimizde tüm diş sağlığı
            ihtiyaçlarınız için profesyonel çözümler sunuyoruz.
          </p>
        </div>

        <div className="hizmetler__grid">
          {HIZMETLER.map((hizmet, index) => (
            <HizmetKarti
              key={hizmet.id}
              hizmet={hizmet}
              gecikme={index * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hizmetler;
