"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

const eatSpots = [
  {
    name: "Roadside Grills",
    location: "McArthur Highway",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800",
    tag: "Authentic",
    desc: "The soul of Gerona dining—freshly grilled meats and local favorites right by the highway.",
  },
  {
    name: "Farm-to-Table Cafes",
    location: "Brgy. Pinasling",
    img: "https://images.unsplash.com/photo-1559925393-8be0ec41b508?q=80&w=800",
    tag: "Aesthetic",
    desc: "Experience fresh coffee and organic meals surrounded by Gerona's lush greenery.",
  },
  {
    name: "Gerona Public Market",
    location: "Poblacion",
    img: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=800",
    tag: "Local Scene",
    desc: "The ultimate breakfast spot for authentic 'Tarlac-style' pancit and hot rice cakes.",
  },
  {
    name: "Hidden Garden Restos",
    location: "Various Locations",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800",
    tag: "Must Visit",
    desc: "Quiet, family-owned restaurants serving heirloom recipes in beautiful garden settings.",
  },
];

export default function FoodHub() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToItem = (index: number) => {
    setActiveIndex(index);
    if (scrollRef.current) {
      const container = scrollRef.current;
      const card = container.children[index] as HTMLElement;
      const scrollPos =
        card.offsetLeft - (container.offsetWidth - card.offsetWidth) / 2;

      container.scrollTo({
        left: scrollPos,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="food" className="py-32 bg-white overflow-hidden">
      {/* Title Section */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="text-left">
            <span className="text-ocean-500 font-black tracking-[0.5em] uppercase text-[10px]">
              Dine & Discover
            </span>
            <h2 className="text-6xl md:text-8xl font-black text-ocean-900 tracking-tighter mt-2">
              Eat Spots<span className="text-ocean-500">.</span>
            </h2>
          </div>
          <p className="text-ocean-900/40 font-bold text-[10px] uppercase tracking-widest max-w-[200px] leading-loose md:text-right">
            From highway grills to hidden garden cafes.
          </p>
        </div>
      </div>

      {/* Gallery Wrapper */}
      <div className="relative group">
        <div
          ref={scrollRef}
          onScroll={() => {
            // Optional: Detect scroll position to update activeIndex automatically
          }}
          className="flex gap-8 px-[10%] overflow-x-auto no-scrollbar snap-x snap-mandatory pb-24"
          style={{ scrollBehavior: "smooth" }}
        >
          {eatSpots.map((item, i) => (
            <motion.div
              key={i}
              className="snap-center relative flex-shrink-0 w-[85vw] md:w-[500px] cursor-pointer"
              whileTap={{ scale: 0.98 }}
            >
              <div className="overflow-hidden rounded-[3.5rem] aspect-[16/10] md:aspect-[4/3] shadow-2xl bg-ocean-100">
                <img
                  src={item.img}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  alt={item.name}
                />
              </div>

              <div className="mt-8 px-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-ocean-900 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                    {item.tag}
                  </span>
                  <span className="text-ocean-500 font-bold text-[10px] uppercase tracking-widest">
                    {item.location}
                  </span>
                </div>
                <h3 className="text-3xl font-black text-ocean-900 uppercase italic leading-none mb-4">
                  {item.name}
                </h3>
                <p className="text-ocean-900/60 text-sm font-medium leading-relaxed max-w-sm">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- MINIMALIST DOT NAV --- */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30">
          <div className="flex items-center gap-2.5 px-5 py-3 glass rounded-full border border-ocean-900/5 shadow-xl backdrop-blur-xl">
            {eatSpots.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToItem(i)}
                className="relative flex items-center justify-center focus:outline-none"
              >
                <motion.div
                  animate={{
                    width: activeIndex === i ? 30 : 8,
                    backgroundColor:
                      activeIndex === i ? "#003b5c" : "#003b5c22",
                  }}
                  className="h-[8px] rounded-full transition-all duration-500 ease-[0.32,0.72,0,1]"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
