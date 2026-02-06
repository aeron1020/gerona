"use client";
import { motion } from "framer-motion";

export default function History() {
  const historyEras = [
    {
      year: "1704",
      title: "The Paontalon Mission",
      label: "Dominican Foundation",
      content:
        "The story begins in Paontalon, a strategic settlement along the river. Dominican missionaries arrived to establish a mission, tasked with integrating the local populace into the colonial spiritual and administrative grid under the Vicar of Malanguey.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv_P8aRhZKa-3ldFCRE_6HmD7JwxIWVV954g&s",
      align: "right",
    },
    {
      year: "1722",
      title: "Village of Paniqui",
      label: "Territorial Expansion",
      content:
        "As the population grew, Paontalon was formally recognized as a 'visita' or village. It was annexed to the Municipality of Paniqui, which at the time fell under the expansive jurisdiction of the Province of Pangasinan.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Paniqui%2CTarlacjf5462_03.JPG/500px-Paniqui%2CTarlacjf5462_03.JPG",
      align: "left",
    },
    {
      year: "1765",
      title: "The Girona Identity",
      label: "Spanish Influence",
      content:
        "In a symbolic gesture of colonial ties, the settlement was renamed 'Gerona.' This was a tribute to Girona, Spain—the 'City of Four Rivers'—honoring Governor-General Narciso Claveria’s Spanish roots and the local landscape's own water features.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Girona_des_de_l_aire_edited.jpg/960px-Girona_des_de_l_aire_edited.jpg",
      align: "right",
    },
    {
      year: "19th Century",
      title: "The Rise of 'Barug'",
      label: "Migration Patterns",
      content:
        "A wave of migration from the Northern provinces saw settlers clearing a 'Barug' (Pangasinense for 'little forest'). These industrious settlers eventually formed the demographic backbone of the town, blending Pangasinense and Ilocano cultures.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/04369jfSingat_Cadanglaan_Pura_Gerona_Ramos_Welcome_Tarlac_Roadfvf_12.JPG/1280px-04369jfSingat_Cadanglaan_Pura_Gerona_Ramos_Welcome_Tarlac_Roadfvf_12.JPG",
      align: "left",
    },
    {
      year: "1844",
      title: "Independent Sovereignty",
      label: "Civil Government",
      content:
        "Gerona successfully petitioned for independence from Paniqui. By 1845, the town established its own civil government, with Don Anacleto Melegrito serving as the first Gobernadorcillo, marking its birth as a self-governing entity.",
      img: "https://tarlakenyo.com/wp-content/uploads/2023/01/Town-Hall-Gerona-scaled.jpg",
      align: "right",
    },
    {
      year: "1873",
      title: "The Tarlac Inclusion",
      label: "Provincial Pillar",
      content:
        "With the creation of the Province of Tarlac by royal decree, Gerona was strategically integrated as one of its core municipalities. It has since served as a vital link between the northern and central plains of Luzon.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Tarlac_Provincial_Capitol_plaza_side_view_%28Romulo_Boulevard%2C_Tarlac_City%3B_07-23-2023%29.jpg/2560px-Tarlac_Provincial_Capitol_plaza_side_view_%28Romulo_Boulevard%2C_Tarlac_City%3B_07-23-2023%29.jpg",
      align: "left",
    },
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
            Legacy of the Central Plains
          </motion.span>
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-black text-ocean-900 tracking-tighter mt-4"
          >
            History<span className="text-ocean-500">.</span>
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-ocean-100 to-transparent hidden lg:block" />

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
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    x: era.align === "left" ? 40 : -40,
                  }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full lg:w-[48%] aspect-video lg:aspect-square rounded-[2rem] overflow-hidden shadow-xl relative group"
                >
                  <img
                    src={era.img}
                    alt={era.title}
                    className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-ocean-900/20 mix-blend-multiply opacity-40 group-hover:opacity-0 transition-opacity duration-700" />
                </motion.div>

                {/* Desktop Center Point */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center z-20">
                  <div className="w-2 h-2 rounded-full bg-ocean-500 ring-8 ring-white shadow-sm" />
                </div>

                {/* Content Side */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="w-full lg:w-[42%] flex flex-col items-start"
                >
                  <div className="flex flex-col gap-1 mb-6">
                    <span className="text-ocean-500 font-black text-[10px] tracking-[0.3em] uppercase">
                      {era.year} — {era.label}
                    </span>
                    <h3 className="text-4xl md:text-5xl font-black text-ocean-900 tracking-tight leading-none italic">
                      {era.title}
                    </h3>
                  </div>

                  <div className="glass p-8 rounded-[2rem] border-ocean-50/50 bg-white/50 backdrop-blur-md shadow-sm">
                    <p className="text-ocean-950/80 leading-relaxed text-lg font-medium">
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
