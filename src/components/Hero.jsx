import { KLINIK } from "../constants";
import "./Hero.css";

function Hero() {
  const handleRandevu = () => {
    window.location.href = KLINIK.telefonHref;
  };

  const handleWhatsapp = () => {
    window.open(KLINIK.whatsapp, "_blank");
  };

  return (
    <section className="hero" id="hero">
      {/* Arka plan deseni */}
      <div className="hero__desen" aria-hidden="true" />

      <div className="hero__ic">
        {/* SOL: İçerik */}
        <div className="hero__icerik">
          <div className="rozet">✦ {KLINIK.kurulusYili}'ten Beri Hizmetinizdeyiz</div>

          <h1 className="hero__baslik">
            Gülüşünüz<br />
            <span>Geleceğinizdir</span>
          </h1>

          <p className="hero__aciklama">
            Modern teknoloji ve uzman kadromuzla sağlıklı, estetik gülüşler tasarlıyoruz.
            Her hasta için kişiselleştirilmiş tedavi planları sunuyoruz.
          </p>

          <div className="hero__butonlar">
            <button className="btn-birincil" onClick={handleRandevu}>
              📅 Randevu Al
            </button>
            <button className="btn-ikincil" onClick={handleWhatsapp}>
              💬 WhatsApp
            </button>
          </div>

          {/* Güven göstergeleri */}
          <div className="hero__guvence">
            <div className="hero__guvence-item">
              <div className="hero__guvence-sayi">15K+</div>
              <div className="hero__guvence-etiket">Mutlu Hasta</div>
            </div>
            <div className="hero__guvence-ayrac" />
            <div className="hero__guvence-item">
              <div className="hero__guvence-sayi">9+</div>
              <div className="hero__guvence-etiket">Yıl Deneyim</div>
            </div>
            <div className="hero__guvence-ayrac" />
            <div className="hero__guvence-item">
              <div className="hero__guvence-sayi">98%</div>
              <div className="hero__guvence-etiket">Memnuniyet</div>
            </div>
          </div>
        </div>

        {/* SAĞ: Görsel kart */}
        <div className="hero__gorsel">
          <div className="hero__kart">
            <div className="hero__kart-ikon">🏥</div>
            <div className="hero__kart-yazi">Modern Klinik</div>
            <div className="hero__kart-alt">İleri teknoloji ekipmanlar</div>
          </div>

          {/* Dekoratif badge */}
          <div className="hero__badge-ust">
            <div className="hero__badge-nokta" />
            <span>Bugün randevu mevcut</span>
          </div>

          <div className="hero__badge-alt">
            <div style={{ fontSize: 28, fontWeight: 800 }}>⭐ 4.9</div>
            <div style={{ fontSize: 12, opacity: 0.8 }}>Google Puanı</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
