import React from "react";

export default function AboutPage() {
  return (
    <div className="bg-[#FFF8EC] min-h-screen font-inter">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-black text-[#546B41] tracking-tighter">
            Tentang <span className="text-[#99AD7A]">Kos Bahagia</span>
          </h1>
          <p className="text-[#546B41]/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Membangun ekosistem hunian digital yang nyaman, transparan, dan terpercaya bagi pemilik maupun penyewa kos di Kota Ende.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#DCCCAC] rounded-[48px] -z-10"></div>
            <img 
              src="/gambar/gambar-kos.png" 
              alt="Visi Kami" 
              className="w-full h-[500px] object-cover rounded-[40px] shadow-2xl shadow-[#546B41]/10"
            />
            <div className="absolute -bottom-8 -right-8 bg-[#546B41] text-[#FFF8EC] p-8 rounded-[32px] shadow-xl hidden md:block max-w-[250px]">
              <p className="text-3xl font-bold mb-1">#1</p>
              <p className="text-sm opacity-80">Platform Manajemen Kos Terpercaya di Bandung</p>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-[#546B41] mb-4 flex items-center gap-3">
                <span className="w-10 h-[2px] bg-[#99AD7A]"></span> Visi Kami
              </h2>
              <p className="text-[#546B41]/80 leading-relaxed text-lg">
                Menjadi platform manajemen kos nomor satu yang mengedepankan kemudahan akses teknologi untuk meningkatkan kualitas hidup para penghuni kos melalui digitalisasi yang asri.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#546B41] mb-6 flex items-center gap-3">
                <span className="w-10 h-[2px] bg-[#99AD7A]"></span> Misi Kami
              </h2>
              <div className="space-y-4">
                {[
                  { id: "01", text: "Menyediakan sistem pembayaran yang otomatis dan aman." },
                  { id: "02", text: "Menciptakan lingkungan hunian yang asri dan terjaga keamanannya." },
                  { id: "03", text: "Mempermudah komunikasi antara pemilik dan penyewa melalui fitur chat." }
                ].map((misi) => (
                  <div key={misi.id} className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-[#DCCCAC]/30 transition-colors">
                    <span className="text-[#99AD7A] font-black text-xl">{misi.id}</span>
                    <p className="text-[#546B41]/80 font-medium">{misi.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-[#546B41] rounded-[48px] p-12 grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#99AD7A]/10 rounded-full -mr-32 -mt-32"></div>
          
          {[
            { label: "Penghuni Aktif", val: "100+" },
            { label: "Kamar Tersedia", val: "50+" },
            { label: "Lokasi Strategis", val: "10+" },
            { label: "Rating Kepuasan", val: "4.8" }
          ].map((stat, i) => (
            <div key={i} className="relative z-10">
              <h3 className="text-4xl md:text-5xl font-black text-[#FFF8EC] mb-2">{stat.val}</h3>
              <p className="text-[#FFF8EC]/60 text-sm font-medium uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}