"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

const eatSpots = [
  
  {
    name: "Isdaan Floating Village",
    location: "Brgy. Salapungan",
    img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepya7t8VbYllLf0-ekbkGxNVz8fFtw8M_LfqbC7eG8KXDgGXAZTnXDVLhZun3Z39r2ixQAC77q7g3dUGwkIF6ixCUNy5VFPLNxBg6g5GLb0eY0446mdaESQibDJPWe9mBb9oGKK=s1360-w1360-h1020-rw", 
    tag: "Iconic Destination",
    desc: "A sprawling floating sanctuary. Dine in bamboo huts over water while surrounded by giant sculptures and the legendary Tacsiyapo wall."
  },
  
  {
    name: "Sianing’s Food House",
    location: "Poblacion III",
    img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwervqn01bx33VYvGaHMK5sfrbMBBOMTqU2EwsXXy-c3K4HFDxSADT_p5QrTn4fAeWmPDSgXJcvhDp119wZJb07Ap5z39YWlMLtmHOtpkq0r7am3VF3uTpZoBJJ3WInkR0_1BR6wDJQ=s1360-w1360-h1020-rw", 
    tag: "The Heritage Kitchen",
    desc: "A roadside legend since 1970. Sianing's is the home of the best Bulalo in Tarlac, offering that authentic 'lutong-bahay' taste that spans generations."
  },
  {
    name: "Gerona Food Ave",
    location: "Poblacion III",
    img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwep-Fl35npGCGCBTBAhBduCyAsrUu6VtLGLbZQmq9-Oa-EKdYwUmHi1sPY6W9CW0MdWkEusAvMNApye9wMwIW7BqNa1zSTU7JP-UFXo3j7RHe3tY8cxFG2V31kOfQGx2IQy1nxm6=s1360-w1360-h1020-rw", 
    tag: "Street Food Hub",
    desc: "The heartbeat of Gerona after dark. An open-air feast of local street flavors—from grilled delights to sweet treats—where the community meets to eat."
  },
  {
    name: "Kape Tons",
    location: "Brgy. Buenlag",
    img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepwiAtnd_CWP5Tv6eVfJwlMTLHqV6V0414d-4sRCkQoR3uWdXMzDqWuwFfKHsJAu8O6d0xQcrHoXyyKzE674V6CiijXu1XOYvs0GPQreqCqQCmxLQDeP17znoLsD89TjvHxkgOQBg=s1360-w1360-h1020-rw", 
    tag: "The Hidden Gem",
    desc: "Gerona's own 'Starbucks' in the heart of the barangay. A minimalist sanctuary offering premium coffee blends and a chic, quiet escape from the city rush."
  },
  
  {
    name: "Kabsat Gerona",
    location: "Poblacion II",
    img: "https://scontent.fmnl13-4.fna.fbcdn.net/v/t39.30808-6/552649344_1221194253360882_4973721798756258169_n.jpg?stp=dst-jpg_s600x600_tt6&_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEunAlSrEWqVVRBnEU-k_iEhvr_RroRKw-G-v9GuhErDxxzzjhuIpuUHISQzoG_fLvfafPW59yZM4RV9kn38cVn&_nc_ohc=8sj1HSdnGMsQ7kNvwHcg8Js&_nc_oc=AdlJ2PrY1Z1iPgEYmO388gNhN05BZLyL5SXgv88XuTtC2M9trYoiYPf2KSc_GReOhy-z1qyy6Cf1-6oc6677jRgv&_nc_zt=23&_nc_ht=scontent.fmnl13-4.fna&_nc_gid=jRp05ff9o_itGvtVxCU23Q&oh=00_AftaKM3XMGHvo88MmciIVcqVB65GNzV6-B4wDQB8f1phbA&oe=698BAA7C", 
    tag: "Modern Fusion",
    desc: "Where rustic charm meets contemporary Filipino flavors. Famous for its cozy atmosphere and dishes that feel like home with a gourmet twist."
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
