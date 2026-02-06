"use client";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const { scrollY } = useScroll();

  // Parallax: Text moves slower than scroll for depth
  const textY = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-ocean-950"
    >
      {/* Background subtle zoom  */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src="https://geronatarlac.gov.ph/wp-content/uploads/2022/09/308219966_793617081854472_7759124537645657504_n.jpg"
          className="w-full h-full object-cover brightness-50"
          alt="Gerona Landscape"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/20 via-transparent to-ocean-950" />
      </div>

      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-20 flex flex-col items-center text-center px-6"
      >
        <img
          src="https://geronatarlac.gov.ph/wp-content/uploads/2021/04/gerona-36156667.png"
          className="w-24 h-24 md:w-32 md:h-32 mb-8 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          alt="Official Seal"
        />

        <span className="text-ocean-accent font-black tracking-[0.6em] uppercase text-[10px] mb-4">
          Province of Tarlac
        </span>

        <h1 className="text-8xl md:text-[12rem] font-black text-white mb-6 tracking-tighter leading-none italic">
          Gerona<span className="text-ocean-accent">.</span>
        </h1>

        <div className="flex flex-col items-center gap-8 mt-4">
          <p className="text-blue-100/60 font-medium max-w-md text-sm md:text-base italic">
            "Where heritage meets the horizon."
          </p>

          {/* Scroll Indicator */}
          <div className="w-[1px] h-12 bg-gradient-to-b from-ocean-accent to-transparent relative overflow-hidden">
            <motion.div
              animate={{ y: [0, 48] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-white"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
