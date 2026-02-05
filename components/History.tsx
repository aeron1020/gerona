"use client";

export default function History() {
  const historyEras = [
    {
      period: "1704 - 1722",
      title: "The Legacy of Paontalon",
      content:
        "The history of the Municipality of Gerona can be traced back to 1704 when Dominican Missionaries started to propagate the Catholic faith. Charged with converting local inhabitants of 'Paontalon' (the original name), it was recognized as a small village by 1722 under the Municipality of Paniqui.",
      img: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8d/Paniqui_Tarlac.png/250px-Paniqui_Tarlac.png",
    },
    {
      period: "Early 19th Century",
      title: "The Migration to 'Barug'",
      content:
        "Inhabitants flourished as Ilocanos and Pangasinenses migrated in search of opportunity. They settled on a hill by a little forest named 'Barug' (Pangasinense for little forest) or 'Pugo' in Ilocano. The name Barug prevailed as the Pangasinenses outnumbered the Ilocanos.",
      img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800",
    },
    {
      period: "1765",
      title: "Honoring Girona, Spain",
      content:
        "In 1765, the name Barug was officially changed to Gerona in honor of the Spanish Governor-General Narciso Claveria, who hails from Girona, Spain—a city at the confluence of the Ter, Onyar, Galligants, and Güell rivers.",
      img: "https://images.unsplash.com/photo-1512753360415-005936a431fa?auto=format&fit=crop&q=80&w=800",
    },
    {
      period: "1844 - 1873",
      title: "Independence & Tarlac Roots",
      content:
        "In 1844, Gerona finally became an independent town. Don Anacleyo Melegrito became the first Gobernadorcillo in 1845. By 1873, when Tarlac Province was founded, Gerona was proudly included as one of its founding towns.",
      img: "https://images.unsplash.com/photo-1585913651156-613d55645d6d?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <section id="history" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-black text-emerald-950 uppercase tracking-tighter">
          Our History
        </h2>
        <div className="h-1.5 w-20 bg-emerald-600 mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="space-y-24">
        {historyEras.map((era, index) => (
          <div
            key={index}
            className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center group`}
          >
            {/* Glass Narrative Card */}
            <div className="w-full md:w-1/2 glass p-10 rounded-[2.5rem] transition-all duration-500 hover:shadow-2xl border-emerald-100/50">
              <span className="text-emerald-700 font-black text-xs tracking-[0.2em] uppercase">
                {era.period}
              </span>
              <h3 className="text-3xl font-black text-emerald-900 mt-2 mb-4 leading-tight">
                {era.title}
              </h3>
              <p className="text-emerald-900/80 leading-relaxed text-[15px]">
                {era.content}
              </p>
            </div>

            {/* Image Box with Flash Effect */}
            <div className="w-full md:w-1/2 overflow-hidden rounded-[2.5rem] shadow-2xl relative aspect-[4/3]">
              <img
                src={era.img}
                alt={era.title}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
              />
              {/* The "Flash" Overlay - fires on hover */}
              <div className="absolute inset-0 bg-white opacity-0 group-hover:animate-[ping_0.4s_ease-in-out_1] pointer-events-none"></div>

              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/40 via-transparent to-transparent"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
