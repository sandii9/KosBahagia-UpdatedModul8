"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#546B41] sticky top-0 z-50 px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/home" className="flex items-center gap-3">
          <img src="/gambar/logo.png" alt="Logo" className="w-10 h-10 rounded-full" />
          <span className="text-xl font-bold text-[#FFF8EC]">
            Kos<span className="text-[#99AD7A]">Bahagia</span>
          </span>
        </Link>

        {/* Menu Desktop */}
        <div className="hidden md:flex gap-8 font-medium text-[#FFF8EC] tracking-wide">
          <Link href="/home" className="hover:text-[#99AD7A] transition">Beranda</Link>
          <Link href="/about" className="hover:text-[#99AD7A] transition">Tentang</Link>
          <Link href="/services" className="hover:text-[#99AD7A] transition">Layanan</Link>
          <Link href="/contact" className="hover:text-[#99AD7A] transition">Kontak</Link>
        </div>

        {/* Button Desktop */}
        <button className="hidden md:block bg-[#99AD7A] text-[#546B41] px-6 py-2 rounded-full font-bold hover:bg-[#FFF8EC] transition">
          Login / Daftar
        </button>

        {/* Hamburger */}
        <button
          className="md:hidden text-[#FFF8EC] text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-4 flex flex-col gap-4 text-[#FFF8EC] font-medium bg-[#546B41] p-4 rounded-lg"
          >
            {["Beranda", "Tentang", "Layanan", "Kontak"].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={`/${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="block hover:text-[#99AD7A]"
                >
                  {item}
                </Link>
              </motion.div>
            ))}

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-[#99AD7A] text-[#546B41] px-4 py-2 rounded-full font-bold mt-2"
            >
              Login / Daftar
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}