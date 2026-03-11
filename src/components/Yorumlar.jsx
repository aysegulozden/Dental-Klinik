import { useState, useEffect, useRef } from "react";
import { YORUMLAR } from "../constants";
import "./Yorumlar.css";

// Yıldız bileşeni — yıldız sayısını prop olarak alır
function Yildizlar({ sayi }) {
  return (
    <div className="yildizlar">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= sayi ? "yildiz yildiz--dolu" : "yildiz"}>
          ★
        </span>
      ))}
    </div>
  );
}

// Tek yorum kartı
function YorumKarti({ yorum, gecikme }) {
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
      className="yorum-karti reveal"
      style={{ transitionDelay: `${gecikme}s` }}
    >
      <Yildizlar sayi={yorum.yildiz} />
      <p className="yorum-karti__metin">"{yorum.yorum}"</p>
      <div className="yorum-karti__yazar">
        <div className="yorum-karti__avatar">
          {yorum.isim[0]}
        </div>
        <div>
          <div className="yorum-karti__isim">{yorum.isim}</div>
          <div className="yorum-karti__dogrulama">✓ Doğrulanmış Hasta</div>
        </div>
        <div className="yorum-karti__google">
          <span style={{ fontSize: 16 }}>G</span>
        </div>
      </div>
    </div>
  );
}

function Yorumlar() {
  const [aktifIndex, setAktifIndex] = useState(0);

  // Her 4 saniyede otomatik geçiş (mobil için)
  useEffect(() => {
    const interval = setInterval(() => {
      setAktifIndex((prev) => (prev + 1) % YORUMLAR.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bolum yorumlar" id="yorumlar">
      <div className="bolum-ic">
        <div className="bolum-baslik-wrap">
          <div className="rozet">⭐ Hasta Yorumları</div>
          <h2 className="bolum-baslik">
            Hastalarımız <span>Ne Diyor?</span>
          </h2>
          <p className="bolum-aciklama">
            Binlerce mutlu hastamızın deneyimleri, bizi her gün daha iyi
            olmaya motive ediyor.
          </p>
        </div>

        {/* Genel puan göstergesi */}
        <div className="yorumlar__genel-puan">
          <div className="yorumlar__puan-sayi">4.9</div>
          <div>
            <Yildizlar sayi={5} />
            <div style={{ fontSize: 13, color: "var(--yazi-acik)", marginTop: 4 }}>
              Google'da 200+ değerlendirme
            </div>
          </div>
        </div>

        {/* Yorum kartları grid */}
        <div className="yorumlar__grid">
          {YORUMLAR.map((yorum, index) => (
            <YorumKarti
              key={yorum.id}
              yorum={yorum}
              gecikme={index * 0.1}
            />
          ))}
        </div>

        {/* Google'da değerlendir butonu */}
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <button
            className="btn-ikincil"
            onClick={() => window.open("https://google.com", "_blank")}
          >
            Google'da Değerlendir →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Yorumlar;
