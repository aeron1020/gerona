"use client";
import { motion } from "framer-motion";

export default function History() {
  const historyEras = [
    {
      year: "1704",
      title: "The Paontalon Mission",
      content: "Dominican Missionaries arrived to propagate the faith in 'Paontalon'. The Vicar of Malanguey was charged with converting the local inhabitants to Catholicism.",
      img: "https://images.unsplash.com/photo-1548625361-195feee10f8c?auto=format&fit=crop&q=80&w=800",
      align: "right",
    },
    {
      year: "1722",
      title: "Village of Paniqui",
      content: "Paontalon was officially recognized as a small village and incorporated into the Municipality of Paniqui, then part of Pangasinan province.",
      img: "https://images.unsplash.com/photo-1590059132718-2661bf0dfc41?auto=format&fit=crop&q=80&w=800",
      align: "left",
    },
    {
      year: "19th Century",
      title: "The Rise of 'Barug'",
      content: "Migrants from the North settled by a small forest. They named it 'Barug' (Pangasinense for little forest). The Pangasinense settlers eventually outnumbered the Ilocanos.",
      img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800",
      align: "right",
    },
    {
      year: "1765",
      title: "A Tribute to Girona",
      content: "The name Barug was changed to Gerona in honor of Spanish Governor-General Narciso Claveria, who hailed from Girona, Spain—the city of four rivers.",
      img: "https://images.unsplash.com/photo-1512753360415-005936a431fa?auto=format&fit=crop&q=80&w=800",
      align: "left",
    },
    {
      year: "1844",
      title: "Independent Sovereignty",
      content: "Gerona finally achieved independence as its own town. In 1845, Don Anacleyo Melegrito was appointed as the first Gobernadorcillo.",
      img: "https://images.unsplash.com/photo-1585913651156-613d55645d6d?auto=format&fit=crop&q=80&w=800",
      align: "right",
    },
    {
      year: "1873",
      title: "The Tarlac Inclusion",
      content: "When the Province of Tarlac was founded by the Spanish Central Government, Gerona was officially integrated as one of its pillar municipalities.",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
      align: "left",
    }
  ];

  return (
    <section id="history" className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-32">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-ocean-500 font-black tracking-[0.4em] uppercase text-[10px]"
          >
            A Journey Through Time
          </motion.span>
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-black text-ocean-900 tracking-tighter mt-4"
          >
            Chronicles.
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-ocean-500/0 via-ocean-200 to-ocean-500/0 hidden lg:block" />

          <div className="space-y-40">
            {historyEras.map((era, index) => (
              <div 
                key={index}
                className={`flex flex-col lg:flex-row items-center justify-between w-full gap-12 lg:gap-0 ${
                  era.align === "left" ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image Side */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, x: era.align === "left" ? 50 : -50 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "circOut" }}
                  className="w-full lg:w-[45%] h-[300px] md:h-[400px] rounded-[3rem] overflow-hidden shadow-2xl relative group"
                >
                  <img 
                    src={era.img} 
                    alt={era.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-ocean-900/10 group-hover:bg-transparent transition-colors duration-500" />
                </motion.div>

                {/* Timeline Dot (Desktop Only) */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-ocean-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10 hidden lg:block" />

                {/* Content Side */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-full lg:w-[45%] lg:px-12"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-4xl font-black text-ocean-900 opacity-20">0{index + 1}</span>
                    <div className="h-[2px] w-8 bg-ocean-500" />
                    <span className="text-ocean-500 font-black text-sm tracking-widest uppercase">{era.year}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black text-ocean-900 mb-6 leading-tight italic">
                    {era.title}
                  </h3>
                  <div className="glass p-8 rounded-[2.5rem] border-ocean-100/50">
                    <p className="text-ocean-900/70 leading-relaxed text-lg font-medium">
                      {era.content}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}