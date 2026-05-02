import React from "react";
import Link from "next/link";

export default function HomePage() {
  const features = [
    { title: "Lokasi Strategis", desc: "Hanya 5 menit ke pusat kampus dan perkantoran di Bandung.", icon: "📍" },
    { title: "Fasilitas Lengkap", desc: "Kamar mandi dalam, AC, WiFi kencang, dan furnitur lengkap.", icon: "✨" },
    { title: "Lingkungan Asri", desc: "Area hijau yang luas untuk tempat tinggal yang lebih sehat.", icon: "🌿" },
    { title: "Keamanan 24/7", desc: "Dilengkapi CCTV dan penjagaan keamanan setiap saat.", icon: "🛡️" },
  ];

  const testimonials = [
    { name: "Andi", role: "Mahasiswa", text: "Kos yang paling nyaman dan tenang selama saya kuliah di Bandung." },
    { name: "Budi", role: "Karyawan", text: "Fasilitas internetnya kencang sekali, sangat membantu buat WFH." },
  ];

  return (
    <div className="bg-[#FFF8EC]">
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="bg-white border-2 border-[#DCCCAC] rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 shadow-sm">
          <div className="flex-1 order-2 md:order-1">
            <h1 className="text-4xl md:text-6xl font-extrabold text-[#546B41] mb-6 leading-tight">
              🏠 Kos Bahagia
            </h1>
            <p className="text-lg text-[#546B41]/80 mb-8 leading-relaxed">
              Kos premium dan asri khusus mahasiswa & pekerja di Bandung. Nikmati kenyamanan hunian dengan fasilitas modern dan lingkungan yang mendukung produktivitas kamu.
            </p>
            <div className="flex gap-4">
              <Link href="/services" className="bg-[#546B41] text-[#FFF8EC] px-8 py-4 rounded-2xl font-bold hover:bg-[#99AD7A] transition shadow-lg shadow-[#546B41]/20">
                Lihat Kamar
              </Link>
              <Link href="/contact" className="bg-transparent border-2 border-[#546B41] text-[#546B41] px-8 py-4 rounded-2xl font-bold hover:bg-[#546B41]/5 transition">
                Tanya Admin
              </Link>
            </div>
          </div>
          <div className="flex-1 order-1 md:order-2">
            <img 
              src="/gambar/gambar-kos.png" 
              alt="Interior Kos Bahagia" 
              className="w-full h-auto rounded-[32px] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#546B41] py-20 text-[#FFF8EC]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Kenapa Memilih Kos Bahagia?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-[#FFF8EC]/10 p-8 rounded-[32px] border border-[#FFF8EC]/20 hover:bg-[#FFF8EC]/20 transition">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-sm opacity-80">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-[#546B41] text-center mb-12">Apa Kata Penghuni?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-10 rounded-[32px] border border-[#DCCCAC] shadow-sm italic text-[#546B41]">
              <p className="mb-6">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#99AD7A] rounded-full"></div>
                <div className="not-italic">
                  <p className="font-bold">{t.name}</p>
                  <p className="text-xs opacity-70">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}