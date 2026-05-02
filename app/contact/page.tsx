"use client";

import React, { useState } from "react";
import { kirimPesan } from "./actions";

export default function ContactPage() {
  const [isPending, setIsPending] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; title: string; msg: string } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);

    const formData = new FormData(event.currentTarget);
    const result = await kirimPesan(formData);

    setIsPending(false);
    if (result.success) {
      setStatus({ 
        type: "success", 
        title: "Success!", 
        msg: "Silahkan pantau email anda untuk menantikan jawaban dari kami" 
      });
      (event.target as HTMLFormElement).reset();
    } else {
      setStatus({ 
        type: "error", 
        title: "Failed", 
        msg: "Terjadi kesalahan saat mengirim pesan." 
      });
    }
    setShowModal(true);
  }

  return (
    <div className="bg-[#FFF8EC] min-h-screen relative">
      <section className="max-w-7xl mx-auto px-6 py-20 text-center text-[#546B41]">
        <h1 className="text-5xl font-black mb-4">Hubungi Kami</h1>
        <p className="opacity-70 text-lg">Mari terhubung dengan admin Kos Bahagia.</p>
      </section>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 pb-24">
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[40px] border border-[#DCCCAC] shadow-sm">
             <h2 className="text-xl font-bold mb-6 text-[#546B41]">Informasi Kontak</h2>
             <div className="space-y-4 text-sm text-[#546B41]/80">
                <p>📍 Jl. Gatot Subroto, Bandung</p>
                <p>📞 +62 895-7030-57170</p>
                <p>✉️ kosbahagia@gmail.com</p>
             </div>
          </div>
          <img src="/gambar/gambar-kos.png" className="rounded-[40px] h-64 w-full object-cover shadow-lg" alt="Kos" />
        </div>

        <div className="bg-white p-10 rounded-[40px] border border-[#DCCCAC] shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#546B41] ml-2">Nama Lengkap</label>
                <input name="nama" type="text" required className="w-full p-4 rounded-2xl bg-[#FFF8EC]/50 border border-[#DCCCAC] outline-none text-[#546B41]" />
              </div>
              <div>
                <label className="text-xs font-bold text-[#546B41] ml-2">Email</label>
                <input name="email" type="email" required className="w-full p-4 rounded-2xl bg-[#FFF8EC]/50 border border-[#DCCCAC] outline-none text-[#546B41]" />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-[#546B41] ml-2">Subjek</label>
              <select name="subjek" className="w-full p-4 rounded-2xl bg-[#FFF8EC]/50 border border-[#DCCCAC] outline-none appearance-none text-[#546B41]">
                <option>Kerja Sama Bisnis</option>
                <option>Ketersediaan Kamar</option>
                <option>Keluhan Fasilitas</option>
                <option>Lainnya</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-[#546B41] ml-2">Pesan</label>
              <textarea name="pesan" rows={4} required className="w-full p-4 rounded-2xl bg-[#FFF8EC]/50 border border-[#DCCCAC] outline-none resize-none text-[#546B41]"></textarea>
            </div>

            <button 
              disabled={isPending}
              className="w-full bg-[#546B41] text-white py-4 rounded-2xl font-bold hover:bg-[#99AD7A] transition-all disabled:opacity-50"
            >
              {isPending ? "🔄 Mengirim..." : "Kirim Pesan Sekarang"}
            </button>
          </form>
        </div>
      </div>

      {showModal && status && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
          <div className={`w-full max-w-[350px] overflow-hidden rounded-3xl shadow-2xl animate-in fade-in zoom-in duration-300 ${
            status.type === "success" ? "bg-gradient-to-b from-[#99AD7A] to-[#546B41]" : "bg-gradient-to-b from-[#F87171] to-[#EF4444]"
          }`}>
            
            <div className="p-8 text-center text-white space-y-4">
              <div className="mx-auto w-20 h-20 rounded-full bg-white/20 flex items-center justify-center border-2 border-white/50 shadow-inner">
                {status.type === "success" ? (
                  <span className="text-4xl">✓</span>
                ) : (
                  <span className="text-4xl">✕</span>
                )}
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-bold">{status.title}</h3>
                <p className="text-sm opacity-90 leading-relaxed px-4">{status.msg}</p>
              </div>
              
              <div className="pt-4 space-y-2">
                <p className="text-xs font-bold">{status.type === "success" ? "100%" : "0%"}</p>
                <div className="w-full h-1.5 bg-white/30 rounded-full overflow-hidden">
                  <div className={`h-full bg-white transition-all duration-1000 ${status.type === "success" ? "w-full" : "w-0"}`}></div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowModal(false)}
              className="w-full bg-white py-4 font-bold text-sm uppercase tracking-wider hover:bg-gray-50 transition-colors"
              style={{ color: status.type === "success" ? "#546B41" : "#EF4444" }}
            >
              {status.type === "success" ? "Done" : "Try Again"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}