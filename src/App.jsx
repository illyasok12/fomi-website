import { ShieldCheck, Droplets, Smile, Star, ShoppingBag, MessageCircle } from 'lucide-react';
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* 1. Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="tagline">fomi: FOam-nya<br/>para Foodie. 🫧</h1>
          <p className="sub-headline">
            Kuman Mati, Rasa Tetap Asli. Lebih dari sekadar sabun, fomi adalah pelindung saku berbahan murni Eco-Enzyme yang wajib ada sebelum suapan pertamamu.
          </p>
          <a href="#buy" className="btn-primary">Adopsi fomi-mu Sekarang</a>
        </div>
        <div className="hero-image-container">
          <img src="/fomi_hero.png" alt="fomi pocket soap on a cafe table" className="hero-image" />
        </div>
      </section>

      {/* 2. Exclusive Variant */}
      <section className="variant">
        <div className="variant-image-container">
          <img src="/fomi_product.png" alt="fomi Royal Rosemary Edition" className="variant-image" />
        </div>
        <div className="variant-content">
          <h2 className="variant-title">🌿 The Royal Rosemary Edition</h2>
          <p className="variant-desc">
            Sabun saku yang diciptakan khusus untuk mereka yang memiliki selera tinggi. Menggabungkan keaslian antiseptik biologis dengan kemewahan visual botani murni.
          </p>
          <div className="aroma-profile">
            <div className="aroma-title">Aroma Profile: Orange Blossom & Bergamot</div>
            <p>Sensasi wangi parfum butik Paris kelas atas. Segar, mahal, dan ampuh menenggelamkan bau amis di tangan seketika tanpa menempel di makanan.</p>
          </div>
          <br/>
          <p><strong>Kesan Visual:</strong> Satu tangkai daun Rosemary murni berdiri tegak dan megah di dalam cairan amber keemasan. Visual botanical luxury yang sangat disengaja untuk memanjakan mata.</p>
          <br/>
          <p><strong>Mood Booster:</strong> Sangat elegan, berkelas, dan langsung menaikkan gengsi serta rasa percaya diri saat kamu mengeluarkannya di atas meja restoran.</p>
        </div>
      </section>

      {/* 3. USP Section */}
      <section className="usp">
        <h2 className="usp-header">Mengapa Memilih fomi?</h2>
        <div className="usp-grid">
          <div className="usp-card">
            <ShieldCheck className="usp-icon" size={48} strokeWidth={1.5} />
            <h3 className="usp-title">🦠 100% Active Living Enzyme</h3>
            <p>Sabun pasaran meninggalkan residu kimia yang bikin makanan jadi terasa pahit saat disuap pakai tangan. fomi menggunakan biokatalisator organik aktif dari alam yang meluruhkan bakteri dengan tegas tanpa merusak cita rasa hidanganmu.</p>
          </div>
          <div className="usp-card">
            <Droplets className="usp-icon" size={48} strokeWidth={1.5} />
            <h3 className="usp-title">💧 Skincare-Infused</h3>
            <p>Kenapa wajah dirawat serum mahal tapi tangan disiksa sabun kimia? fomi mengandung Hydrolyzed Collagen agar tanganmu tetap kenyal dan anti-keriput setiap habis cuci tangan.</p>
          </div>
          <div className="usp-card">
            <Smile className="usp-icon" size={48} strokeWidth={1.5} />
            <h3 className="usp-title">🎨 Adopt & Name Your fomi</h3>
            <p>Kami tidak menjual benda mati. Setiap kotak fomi dilengkapi Stiker Ekspresi DIY. Tempelkan sendiri wajah gelembung fomi sesuai mood-mu, beri dia nama, dan jadikan ia teman setiamu di meja makan!</p>
          </div>
        </div>
      </section>

      {/* 4. Testimonials */}
      <section className="testimonials">
        <h2 className="testi-header">Bukti Teman Skena</h2>
        <div className="testi-carousel">
          <div className="testi-card">
            <div className="testi-stars">
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
            </div>
            <p className="testi-text">"Semenjak ada fomi di tas, gue udah gak pernah parno lagi makan Nasi Padang atau ayam goreng pakai tangan di mal. Untung fomi busanya lembut banget, wangi rosemary-nya mewah, dan yang paling penting: rasa makanannya tetep asli, gak kecampur bau sabun kimia!"</p>
            <div className="testi-user">
              <div className="testi-avatar">N</div>
              <div className="testi-username">@NadiaFoodie</div>
            </div>
          </div>
          <div className="testi-card">
            <div className="testi-stars">
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
            </div>
            <p className="testi-text">"Awalnya beli karena botolnya gemes banget buat dipajang di meja kafe pas lagi nongkrong. Eh, ternyata temen-temen pada salfok nanya beli di mana. Stiker mukanya bisa diganti-ganti sendiri lagi, gokil sih idenya!"</p>
            <div className="testi-user">
              <div className="testi-avatar">K</div>
              <div className="testi-username">@Kevinskena</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer CTA */}
      <section id="buy" className="footer-cta">
        <h2 className="footer-header">Siap Menikmati Setiap Suapan Tanpa Parno?</h2>
        <div className="cta-buttons">
          <a href="#" className="btn-wide btn-tiktok">
            <ShoppingBag /> Beli Cepat via TikTok Shop
          </a>
          <a href="#" className="btn-wide btn-shopee">
            <ShoppingBag /> Buru Gratis Ongkir di Shopee
          </a>
          <a href="#" className="btn-wide btn-wa">
            <MessageCircle /> Tanya Fom-Fom (Admin WhatsApp)
          </a>
        </div>
      </section>
    </div>
  );
}

export default App;
