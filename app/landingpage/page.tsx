"use client";
import React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [open, setOpen] = useState(false);

return (
    <main className="bg-[#FFF8EC] text-[#546B41]">
      <section className="pt-20 pb-12 max-w-7xl mx-auto px-6">
        <div className="bg-[#DCCCAC] p-12 rounded-[40px] text-center">
          <h2 className="text-3xl font-bold text-[#546B41] mb-4">Siap Bergabung Bersama Kami?</h2>
          <p className="text-[#546B41]/80 mb-8">Kamar terbatas! Pesan sekarang sebelum kehabisan.</p>
          <button className="bg-[#546B41] text-[#FFF8EC] px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-transform">
            Daftar Sekarang
          </button>
        </div>
      </section>

      <section id="beranda" className="max-w-7xl mx-auto px-6 md:px-10 mt-8">
        <div className="grid md:grid-cols-2 gap-8 items-center bg-white/40 p-6 rounded-3xl border">
          <Image
            src="/gambar/gambar-kos.png"
            alt="Kos Bahagia"
            width={600}
            height={400}
            className="rounded-2xl object-cover"
          />

          <div>
            <h2 className="text-3xl md:text-4xl font-bold">🏡 Kos Bahagia</h2>
            <p className="mt-3 text-lg">
              Kos premium dan asri khusus mahasiswa & pekerja. Lokasi strategis,
              nyaman, dan sistem pembayaran digital.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <span>✓ 24 Jam Akses</span>
              <span>✓ Aman</span>
              <span>✓ Parkiran Luas</span>
              <span>✓ Digital Payment</span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="lokasi"
        className="max-w-7xl mx-auto px-6 md:px-10 mt-16 text-center"
      >
        <h2 className="text-2xl md:text-3xl font-bold">📍 Lokasi Strategis</h2>
        <p className="mt-2 text-gray-600">
          Jl. Gatot Subroto, Kota Bandung, Jawa Barat, Indonesia.
        </p>

        <div className="mt-6 rounded-2xl overflow-hidden shadow-md">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18..."
            className="w-full h-[350px] border-0"
            loading="lazy"
          ></iframe>
        </div>
      </section>

      <section id="fasilitas" className="max-w-7xl mx-auto px-6 md:px-10 mt-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Fasilitas</h2>

        <div className="flex gap-4 overflow-x-auto pb-3">
          {["🛏️", "💧", "⚡", "📶", "🗄️", "🌀", "🧺"].map((icon, i) => (
            <div
              key={i}
              className="min-w-[150px] bg-white p-4 rounded-xl shadow text-center"
            >
              <div className="text-4xl">{icon}</div>
              <p className="mt-2 text-sm">Fasilitas</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="fitur"
        className="max-w-7xl mx-auto px-6 md:px-10 mt-20 text-center"
      >
        <h2 className="text-3xl font-bold">Fitur Website</h2>
        <p className="mt-2">Solusi pembayaran kos digital modern</p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {[
            "Notifikasi WA",
            "Multi Role",
            "Dashboard",
            "Detail Tagihan",
            "Virtual Account",
            "Bukti Transaksi",
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold">{item}</h3>
              <p className="text-sm mt-2">Deskripsi fitur {item}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
