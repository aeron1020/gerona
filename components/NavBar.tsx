"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none">
      <nav
        className={`
        pointer-events-auto flex items-center justify-between
        w-full max-w-6xl px-8 py-3 rounded-2xl transition-all duration-700
        ${scrolled ? "glass scale-95 shadow-2xl border-white/50" : "bg-white/10 backdrop-blur-sm"}
      `}
      >
        <div className="flex items-center gap-3">
          <img
            src="https://geronatarlac.gov.ph/wp-content/uploads/2021/04/gerona-36156667.png"
            alt="Logo"
            className="w-10 h-10 drop-shadow-md"
          />
          <div className="flex flex-col leading-none">
            <span className="font-black text-ocean-900 text-xl tracking-tight">
              GERONA
            </span>
            <span className="text-[10px] font-bold text-ocean-500 uppercase tracking-widest">
              Tarlac
            </span>
          </div>
        </div>

        <div className="hidden md:flex gap-10">
          {["Home", "History", "Gallery", "Food", "Industries"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs font-bold text-ocean-900/60 hover:text-ocean-900 transition-all uppercase tracking-widest relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-ocean-500 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <button className="bg-ocean-900 text-white text-[10px] font-bold px-6 py-2.5 rounded-lg hover:bg-ocean-700 transition-all shadow-lg">
          VISIT NOW
        </button>
      </nav>
    </header>
  );
}
