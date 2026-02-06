"use client";
import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  const { scrollY } = useScroll();

  // Hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
      setIsOpen(false);
    } else {
      setHidden(false);
    }

    if (latest > 20) setScrolled(true);
    else setScrolled(false);
  });

  const navItems = ["Home", "Places", "Food", "Industries", "History"];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 md:p-6 pointer-events-none">
      <motion.nav
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: -120, opacity: 0 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        className={`
          pointer-events-auto flex items-center justify-between
          w-full max-w-6xl px-6 py-3 rounded-2xl transition-all duration-700
          ${scrolled || isOpen ? "glass scale-95 shadow-2xl border-white/50" : "bg-white/10 backdrop-blur-sm"}
        `}
      >
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <img
            src="https://geronatarlac.gov.ph/wp-content/uploads/2021/04/gerona-36156667.png"
            alt="Logo"
            className="w-10 h-10 drop-shadow-md"
          />
          <div className="flex flex-col leading-none">
            <span className="font-black text-ocean-900 text-xl tracking-tight uppercase">
              GERONA
            </span>
            <span className="text-[10px] font-bold text-ocean-500 uppercase tracking-widest">
              Tarlac
            </span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10">
          {navItems.map((item) => (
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

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          <a
            href="https://geronatarlac.gov.ph/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block bg-ocean-900 text-white text-[10px] font-bold px-6 py-2.5 rounded-lg hover:bg-ocean-700 transition-all shadow-lg active:scale-95"
          >
            VISIT NOW
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <span
              className={`w-6 h-0.5 bg-ocean-900 transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-ocean-900 transition-all ${isOpen ? "opacity-0" : ""}`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-ocean-900 transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
            ></span>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-x-6 top-24 z-40 md:hidden pointer-events-auto"
          >
            <div className="glass w-full rounded-[2.5rem] p-8 flex flex-col gap-6 shadow-2xl border-white/50">
              {navItems.map((item, i) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-3xl font-black text-ocean-900 tracking-tighter"
                >
                  {item}
                </motion.a>
              ))}
              {/* Mobile Menu Overlay - Bottom Section */}
              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                href="https://geronatarlac.gov.ph/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-ocean-900 text-white font-bold py-4 rounded-2xl mt-4 text-center flex items-center justify-center gap-2 group active:scale-[0.98] transition-transform"
              >
                VISIT NOW
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="opacity-60 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                >
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
