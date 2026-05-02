"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLandingPage = pathname === "/landingpage";

  return (
    <>
      {isLandingPage ? (
        <header className="bg-[#546B41] sticky top-0 z-50 px-6 py-4 shadow-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <a href="/landingpage" className="flex items-center gap-3 cursor-pointer">
              <img src="/gambar/logo.png" alt="Logo" className="w-10 h-10 rounded-full" />
              <span className="text-xl font-bold text-[#FFF8EC]">
                Kos<span className="text-[#99AD7A]">Bahagia</span>
              </span>
            </a>
            
            <a href="/contact" className="text-[#FFF8EC] font-medium hover:text-[#99AD7A] transition">
              Hubungi Kami
            </a>
          </div>
        </header>
      ) : (
        <Navbar />
      )}

      {children}

      {isLandingPage ? (
        <footer className="bg-[#DCCCAC] text-[#546B41] mt-20 border-t border-[#546B41]/20">
          <div className="max-w-7xl mx-auto px-6 py-8 text-center">
            <p className="text-sm text-[#546B41]/80">
              📞 Hubungi kami untuk informasi lebih lanjut: +62 895-7030-57170
            </p>
            <p className="text-xs text-[#546B41]/60 mt-2">
              Silakan login/register untuk mengakses semua fitur
            </p>
          </div>
        </footer>
      ) : (
        <Footer />
      )}
    </>
  );
}
