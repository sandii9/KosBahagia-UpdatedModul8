import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#DCCCAC] text-[#546B41] mt-20 border-t border-[#546B41]/20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">

          <div className="col-span-1 md:col-span-1">
            <Link href="/home" className="flex items-center gap-2 mb-4">
              <img 
                src="/gambar/logo.png" 
                alt="Logo Kos Bahagia" 
                className="w-10 h-10 rounded-full border-2 border-[#546B41]"
              />
              <span className="text-xl font-bold tracking-tight">
                Kos<span className="text-[#99AD7A]">Bahagia</span>
              </span>
            </Link>
            <p className="text-sm text-[#546B41]/80 leading-relaxed">
              Solusi hunian nyaman, asri, dan aman dengan sistem manajemen digital terintegrasi di Kota Bandung.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-[#546B41]">Navigasi</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/home" className="hover:text-[#99AD7A] transition font-medium">Beranda</Link></li>
              <li><Link href="/about" className="hover:text-[#99AD7A] transition font-medium">Tentang Kami</Link></li>
              <li><Link href="/services" className="hover:text-[#99AD7A] transition font-medium">Layanan</Link></li>
              <li><Link href="/contact" className="hover:text-[#99AD7A] transition font-medium">Kontak</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-[#546B41]">Layanan</h3>
            <ul className="space-y-2 text-sm text-[#546B41]/80">
              <li>Pembayaran Digital</li>
              <li>Keamanan 24 Jam</li>
              <li>Manajemen Penyewa</li>
              <li>Laporan Keuangan</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-[#546B41]">Hubungi Kami</h3>
            <p className="text-sm text-[#546B41]/80 mb-2">
              📍 Jl. Gatot Subroto, Kota Bandung, Jawa Barat, Indonesia.
            </p>
            <p className="text-sm text-[#546B41]/80">
              📞 +62 895-7030-57170
            </p>
            <p className="text-sm text-[#546B41]/80 mt-1">
              ✉️ kosbahagia@gmail.com
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-[#546B41]">Media Sosial</h3>
            <ul className="space-y-2 text-sm text-[#546B41]/80">
              <li className="flex items-center gap-2">📱 Instagram: kosbahagia.official</li>
              <li className="flex items-center gap-2">📘 Facebook: KosBahagia.ofc</li>
              <li className="flex items-center gap-2">🐦 Twitter: KosBahagia_ID</li>
              <li className="flex items-center gap-2">🎵 Tiktok: kos.bahagia</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-[#546B41]/20 mt-12 pt-8 text-center text-xs text-[#546B41]/60">
          <p>© {new Date().getFullYear()} Kos Bahagia. All rights reserved. Created with Next.js App Router.</p>
        </div>
      </div>
    </footer>
  );
}