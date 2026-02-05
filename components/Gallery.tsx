// "use client";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { useRef } from "react";

// const PlaceCard = ({ item, index }: { item: any; index: number }) => {
//   const containerRef = useRef(null);
  
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start end", "end start"],
//   });

//   // Smooth Apple-style transitions
//   const scale = useTransform(scrollYProgress, [0, 0.5], [1.3, 1]);
//   const opacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
//   const y = useTransform(scrollYProgress, [0.3, 0.5], [80, 0]);

//   return (
//     <div ref={containerRef} className="h-[200vh] relative">
//       <div className="sticky top-0 h-screen w-full overflow-hidden">
//         {/* Cinematic Background */}
//         <motion.div style={{ scale }} className="absolute inset-0 z-0">
//           <img 
//             src={item.img} 
//             alt={item.title}
//             className="w-full h-full object-cover brightness-[0.45]"
//           />
//           <div className="absolute inset-0 bg-gradient-to-b from-ocean-900/60 via-transparent to-ocean-900/90" />
//         </motion.div>

//         {/* Story Content */}
//         <motion.div 
//           style={{ opacity, y }}
//           className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center text-white"
//         >
//           <span className="px-5 py-1.5 rounded-full border border-white/20 backdrop-blur-xl text-[10px] font-black uppercase tracking-[0.4em] mb-8 bg-white/5">
//             {item.category}
//           </span>
          
//           <h3 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
//             {item.title}
//           </h3>
          
//           <p className="text-lg md:text-2xl font-medium text-blue-100/70 max-w-3xl leading-relaxed italic">
//             "{item.desc}"
//           </p>
          
//           {/* Scroll Progress Line */}
//           <div className="mt-16 w-px h-32 bg-gradient-to-b from-ocean-accent to-transparent opacity-40" />
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default function PlacesToVisit() {
//   const landmarks = [
//     {
//       title: "St. Catherine of Alexandria",
//       category: "The Spiritual Anchor",
//       desc: "Step into the oldest parish in town, where history is etched into every stone. A 19th-century sanctuary that has witnessed the birth and growth of Gerona.",
//       img: "https://images.unsplash.com/photo-1548625361-195feee10f8c?q=80&w=1200",
//     },
//     {
//       title: "La Sagrada Familia",
//       category: "A Sanctuary of Peace",
//       desc: "Located in the quiet outskirts, this church offers a modern architectural embrace for those seeking a moment of silent reflection and prayer.",
//       img: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?q=80&w=1200",
//     },
//     {
//       title: "Shrine of St. Josemaria Escriva",
//       category: "Modern Pilgrimage",
//       desc: "A beacon of contemporary faith. Its majestic structure and serene grounds invite travelers from across the region to experience peace.",
//       img: "https://images.unsplash.com/photo-1518005020251-58296b8646d1?q=80&w=1200",
//     },
//     {
//       title: "Silawan Festival",
//       category: "A Town in Bloom",
//       desc: "When the streets come alive with the rhythm of 'Ragsak' and 'Ranyag.' It is a celebration of light, culture, and the resilient Geroniano spirit.",
//       img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1200",
//     },
//     {
//       title: "Belenismo sa Gerona",
//       category: "The Art of Devotion",
//       desc: "Witness the town transform during the Christmas season, as intricately crafted Belens light up our nights, showcasing the creativity of our local artisans.",
//       img: "https://images.unsplash.com/photo-1511268594014-0e9d1ba5c33e?q=80&w=1200",
//     }
//   ];

//   return (
//     <section id="gallery" className="bg-ocean-900">
//       {/* Introduction Header */}
//       <div className="h-screen flex items-center justify-center text-center px-6">
//         <div>
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             className="mb-8 flex justify-center"
//           >
//             <img 
//               src="https://geronatarlac.gov.ph/wp-content/uploads/2021/04/gerona-36156667.png" 
//               className="w-24 h-24 object-contain" 
//               alt="Official Logo" 
//             />
//           </motion.div>
//           <motion.h2 
//             initial={{ y: 20, opacity: 0 }}
//             whileInView={{ y: 0, opacity: 1 }}
//             className="text-7xl md:text-9xl font-black text-white tracking-tighter"
//           >
//             Places to Visit.
//           </motion.h2>
//           <motion.p 
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             transition={{ delay: 0.3 }}
//             className="text-ocean-accent font-black tracking-[0.5em] uppercase text-xs mt-6"
//           >
//             Scroll to begin the journey
//           </motion.p>
//         </div>
//       </div>

//       {/* The Landmark Story Chapters */}
//       {landmarks.map((item, index) => (
//         <PlaceCard key={index} item={item} index={index} />
//       ))}
      
//       {/* Transition to next section */}
//       <div className="h-[40vh] bg-gradient-to-b from-ocean-900 to-white" />
//     </section>
//   );
// }

"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const PlaceCard = ({ item, index }: { item: any; index: number }) => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Apple-style motion transforms
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.2, 1]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.4, 0.8], [0, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.2, 0.4], [60, 0]);
  const infoX = useTransform(scrollYProgress, [0.4, 0.6], [50, 0]);

  return (
    <div ref={containerRef} className="h-[200vh] relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Layer */}
        <motion.div style={{ scale }} className="absolute inset-0 z-0">
          <img 
            src={item.img} 
            alt={item.title}
            className="w-full h-full object-cover brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ocean-900/60 via-transparent to-ocean-900/90" />
        </motion.div>

        {/* Progress Line (Left Side) */}
        <div className="absolute left-10 top-1/4 h-1/2 w-[1px] bg-white/10 hidden lg:block">
           <motion.div 
            style={{ scaleY: scrollYProgress }} 
            className="w-full h-full bg-ocean-accent origin-top" 
           />
        </div>

        {/* Main Story Content */}
        <motion.div 
          style={{ opacity, y: textY }}
          className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center text-white"
        >
          <span className="px-5 py-1.5 rounded-full border border-white/20 backdrop-blur-xl text-[10px] font-black uppercase tracking-[0.4em] mb-8 bg-white/5 shadow-2xl">
            {item.category}
          </span>
          <h3 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter leading-none">
            {item.title}
          </h3>
          <p className="text-lg md:text-2xl font-medium text-blue-100/70 max-w-3xl leading-relaxed italic border-l-2 border-ocean-accent/30 pl-6">
            "{item.desc}"
          </p>
        </motion.div>

        {/* Floating "Fast Fact" HUD (Bottom Right) */}
        <motion.div 
          style={{ opacity, x: infoX }}
          className="absolute bottom-12 right-6 md:right-12 z-20 glass p-6 rounded-[2rem] max-w-[280px] border-white/20 shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-3">
             <div className="w-2 h-2 rounded-full bg-ocean-accent animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-widest text-ocean-accent">Visitor Insight</span>
          </div>
          <p className="text-white text-sm font-bold leading-snug mb-2">{item.fastFactTitle}</p>
          <p className="text-white/60 text-[11px] leading-relaxed">{item.fastFactBody}</p>
          
          <button className="mt-4 text-[10px] font-black text-white flex items-center gap-2 group">
            LOCATE ON MAP 
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default function PlacesToVisit() {
  const landmarks = [
    {
      title: "St. Catherine",
      category: "The Spiritual Anchor",
      desc: "An 1844 cornerstone of faith, the St. Catherine of Alexandria Parish Church remains the soul of Gerona's heritage.",
      img: "https://images.unsplash.com/photo-1548625361-195feee10f8c?q=80&w=1200",
      fastFactTitle: "Architectural Heritage",
      fastFactBody: "Features a classic Spanish-colonial baroque facade and serves as the seat of major town festivities."
    },
    {
      title: "La Sagrada",
      category: "A Sanctuary of Peace",
      desc: "Located in the quiet outskirts, this church offers a modern architectural embrace for those seeking silent reflection.",
      img: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?q=80&w=1200",
      fastFactTitle: "Modern Sanctuary",
      fastFactBody: "Known for its unique contemporary roofline and serene garden paths perfect for meditation."
    },
    {
      title: "Josemaria Escriva",
      category: "Modern Pilgrimage",
      desc: "A beacon of contemporary faith. Its majestic structure invites travelers from across the region to experience peace.",
      img: "https://images.unsplash.com/photo-1518005020251-58296b8646d1?q=80&w=1200",
      fastFactTitle: "Regional Landmark",
      fastFactBody: "A major pilgrimage site in Tarlac dedicated to the patron saint of ordinary life."
    },
    {
      title: "Silawan Festival",
      category: "A Town in Bloom",
      desc: "When the streets come alive with the rhythm of 'Ragsak' and 'Ranyag.' A celebration of light and resilient spirit.",
      img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1200",
      fastFactTitle: "Annual Highlight",
      fastFactBody: "Celebrated every November featuring street dancing, light displays, and local trade fairs."
    },
    {
      title: "Belenismo",
      category: "The Art of Devotion",
      desc: "Intricately crafted Belens light up our nights, showcasing the immense creativity of our local artisans.",
      img: "https://images.unsplash.com/photo-1511268594014-0e9d1ba5c33e?q=80&w=1200",
      fastFactTitle: "Tarlac's Pride",
      fastFactBody: "Gerona is a frequent top contender in the province-wide Nativity scene making competition."
    }
  ];

  return (
    <section id="places" className="bg-ocean-900">
      <div className="h-screen flex items-center justify-center text-center px-6">
        <div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="mb-8">
            <img src="https://geronatarlac.gov.ph/wp-content/uploads/2021/04/gerona-36156667.png" className="w-20 h-20 mx-auto" alt="Logo" />
          </motion.div>
          <h2 className="text-7xl md:text-[10rem] font-black text-white tracking-tighter uppercase italic opacity-20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none">
            Explore Gerona
          </h2>
          <motion.h2 className="text-6xl md:text-8xl font-black text-white relative z-10 tracking-tight">
            Places to Visit.
          </motion.h2>
          <p className="text-ocean-accent font-black tracking-[0.5em] uppercase text-[10px] mt-4">Scroll to begin the tour</p>
        </div>
      </div>

      {landmarks.map((item, index) => (
        <PlaceCard key={index} item={item} index={index} />
      ))}

      {/* Summary Table Section */}
      <section className="py-32 bg-white rounded-t-[4rem] px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-black text-ocean-900 mb-12 text-center">Traveler's Quick Guide</h3>
          <div className="overflow-hidden glass rounded-3xl border-ocean-100">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-ocean-900 text-white text-[10px] uppercase tracking-widest font-black">
                  <th className="p-6">Destination</th>
                  <th className="p-6">Primary Experience</th>
                  <th className="p-6">Peak Season</th>
                </tr>
              </thead>
              <tbody className="text-ocean-900/80 font-medium text-sm">
                {landmarks.map((l, i) => (
                  <tr key={i} className="border-b border-ocean-500/10 hover:bg-ocean-500/5 transition-colors">
                    <td className="p-6 font-black">{l.title}</td>
                    <td className="p-6">{l.category}</td>
                    <td className="p-6">{i < 3 ? "All Year" : i === 3 ? "November" : "December"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </section>
  );
}