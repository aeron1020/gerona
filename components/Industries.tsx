"use client";
import { motion } from "framer-motion";

const economicPillars = [
  
  {
    title: "Agriculture",
    size: "md:col-span-2 md:row-span-2",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/de/Mount_Kanla-on.jpg",
    label: "The Green Heart",
    desc: "The backbone of Gerona's wealth. From vast rice paddies to the famous sugarcane, sweet corn and high-yield rootcrops, we feed the region with sustainable, traditional farming.",
  },
  {
    title: "Caturay Silawan Art",
    size: "md:col-span-1 md:row-span-2",
    img: "https://geronatarlac.gov.ph/wp-content/uploads/2020/12/79708625_754266858406138_134784929971044352_o.jpg",
    label: "Artisanal Light",
    desc: "Where Brgy. Caturay artisans transform bamboo and spirit into the 'Silawan'—lanterns that define the Tarlac night. A heritage industry of pure craftsmanship.",
  },

  
  {
    title: "CP Foods Gerona",
    size: "md:col-span-1 md:row-span-1",
    img: "https://geronatarlac.gov.ph/wp-content/uploads/2020/12/1200px-Charoen_Pokphand_Foods_logo.svg_-1024x1006.png",
    label: "Partner",
    desc: "Global leader in agri-production.",
  },
  {
   title: "Inuyat Taffy",
    size: "md:col-span-1 md:row-span-1",
    img: "https://files.agriculture.com.ph/2025/09/6-2-744x558.jpg", 
    label: "Local Gold",
    desc: "Gerona's signature pulled sugarcane taffy. A traditional sweet industry that turns raw cane into golden, chewy perfection, unique to our heritage."
  },
  {
    title: "Bignay Wine",
    size: "md:col-span-1 md:row-span-1",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/26/Bugnay_wine.jpg", 
    label: "Artisanal Fermentation",
    desc: "From wild berries to premium bottles. Gerona's Bignay wine industry represents our shift into high-value agricultural processing and craft spirits."
  },
 
];

export default function Industries() {
  return (
    <section
      id="industries"
      className="py-32 px-6 bg-[#000a10] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-ocean-accent font-black tracking-[0.5em] uppercase text-[10px]"
          >
            Economic Landscape
          </motion.span>
          <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter mt-4">
            Legacy & Progress<span className="text-ocean-accent">.</span>
          </h2>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
          {economicPillars.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              whileHover={{ y: -10 }}
              className={`relative rounded-[3rem] overflow-hidden group border border-white/10 bg-ocean-950 ${card.size}`}
            >
              {/* Background Glow for Heritage Items */}
              {i < 2 && (
                <div className="absolute inset-0 bg-ocean-accent/5 animate-pulse z-10 pointer-events-none" />
              )}

              <img
                src={card.img}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60 group-hover:opacity-100"
                alt={card.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000a10] via-[#000a10]/20 to-transparent" />

              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <span className="text-[10px] font-black text-ocean-accent uppercase tracking-[0.4em] mb-3">
                  {card.label}
                </span>
                <h3
                  className={`${i < 2 ? "text-4xl md:text-5xl" : "text-2xl"} font-black text-white italic leading-none mb-4`}
                >
                  {card.title}
                </h3>

                {/* Descriptive text only shows on the "Big Frames" or on Hover for small ones */}
                <p
                  className={`text-white/50 text-sm font-medium leading-relaxed max-w-sm transition-all duration-500 
                  ${i < 2 ? "opacity-100" : "opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0"}`}
                >
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
