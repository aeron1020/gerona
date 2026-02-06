// "use client";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { useRef } from "react";

// const PlaceCard = ({ item, index }: { item: any; index: number }) => {
//   const containerRef = useRef(null);

//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start end", "end start"],
//   });

//   // Main Background Scale
//   const scale = useTransform(scrollYProgress, [0, 0.5], [1.2, 1]);
//   // Text & Main Content Opacity
//   const opacity = useTransform(scrollYProgress, [0.2, 0.4, 0.8], [0, 1, 0]);

//   // Moves from right to left as you scroll down the 200vh section
//   const xRoll = useTransform(scrollYProgress, [0.3, 0.7], ["20%", "-20%"]);

//   return (
//     <div ref={containerRef} className="h-[250vh] relative">
//       {" "}
//       {/* Increased height for longer scroll feel */}
//       <div className="sticky top-0 h-screen w-full overflow-hidden">
//         {/* Background Layer */}
//         <motion.div style={{ scale }} className="absolute inset-0 z-0">
//           <img
//             src={item.img}
//             alt={item.title}
//             className="w-full h-full object-cover brightness-[0.35]"
//           />
//           <div className="absolute inset-0 bg-gradient-to-b from-ocean-900/60 via-transparent to-ocean-900/90" />
//         </motion.div>

//         {/* Main Story Content */}
//         <motion.div
//           style={{ opacity }}
//           className="relative z-10 pt-20 h-full flex flex-col items-center justify-start px-6 text-center text-white"
//         >
//           <span className="px-5 py-1.5 rounded-full border border-white/20 backdrop-blur-xl text-[10px] font-black uppercase tracking-[0.4em] mb-8 bg-white/5 shadow-2xl">
//             {item.category}
//           </span>
//           <h3 className="text-6xl md:text-9xl font-black mb-4 tracking-tighter leading-none">
//             {item.title}
//           </h3>
//           <p className="text-lg md:text-xl font-medium text-blue-100/60 max-w-2xl leading-relaxed italic border-ocean-accent/30">
//             "{item.desc}"
//           </p>
//         </motion.div>

//         {/* ROLLING MINI GALLERY (The "Key Feature") */}
//         <div className="absolute bottom-1/4 w-full overflow-visible z-20 pointer-events-none">
//           <motion.div
//             style={{ x: xRoll, opacity }}
//             className="flex gap-8 px-[10%]"
//           >
//             {item.subImages.map((src: string, i: number) => (
//               <motion.div
//                 key={i}
//                 whileHover={{ scale: 1.05 }}
//                 className="flex-shrink-0 w-64 h-40 md:w-80 md:h-52 rounded-3xl overflow-hidden border-2 border-white/20 glass shadow-2xl rotate-2 group"
//               >
//                 <img
//                   src={src}
//                   className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500"
//                   alt="Detail"
//                 />
//                 <div className="absolute inset-0 bg-ocean-500/20 mix-blend-overlay" />
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>

//         {/* 4. Floating HUD (Bottom Right) */}
//         <motion.div
//           style={{ opacity }}
//           className="absolute bottom-12 right-6 md:right-12 z-30 glass p-6 rounded-[2.5rem] max-w-[280px] border-white/20"
//         >
//           <p className="text-[10px] font-black uppercase tracking-widest text-ocean-accent mb-2">
//             Fast Fact
//           </p>
//           <p className="text-white text-sm font-bold leading-snug">
//             {item.fastFactTitle}
//           </p>
//           <p className="text-white/60 text-[11px] mt-2">{item.fastFactBody}</p>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default function PlacesToVisit() {
//   const landmarks = [
//     {
//       title: "St. Catherine",
//       category: "The Spiritual Anchor",
//       desc: "An 1844 cornerstone of faith, the soul of Gerona's heritage.",
//       img: "https://geronatarlac.gov.ph/wp-content/uploads/2020/12/9493696084_f9b8dd597b_b.jpg",
//       subImages: [
//         "https://geronatarlac.gov.ph/wp-content/uploads/2020/12/125764099_2492415657723764_588749695209812990_n.jpg",
//         "https://scontent.fcrk1-2.fna.fbcdn.net/v/t39.30808-6/593256598_1325587992912869_5474903782930946189_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGPKscwjyZRNZSi6GSsuTZNlahMlCaGHv-VqEyUJoYe_0QVXwZXDYDDC3ee3ve2d3Qao__RALbTM6_JWSrIsbHN&_nc_ohc=ZpwSI6PjTLYQ7kNvwFI6nWi&_nc_oc=AdmMAoQFDmn5lFjl0BkwQHGRWlECdXuGdChsBRnAY91Hr_nrLBPtmDomc_3JXqzTb5s&_nc_zt=23&_nc_ht=scontent.fcrk1-2.fna&_nc_gid=NMPJlVpAKDk-zMKv9B4WLw&oh=00_Afv-XDCmPBkaYAJGRiWKKE-ohcSTNjzwhXxrKbRtWrqnDg&oe=698A53EB",
//         "https://scontent.fcrk1-4.fna.fbcdn.net/v/t39.30808-6/594965337_1325597462911922_6796891635602373441_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGZmICL5yf9pBfs7gmRgM542Pv_XkdrhWPY-_9eR2uFY2JdPashxXMfNSQjdRTfwyobYADvqC7qIXxi8qauzDFz&_nc_ohc=kL6Gr9mcFx4Q7kNvwFOqkI7&_nc_oc=AdkSmbkjrPhq_J4FkzO9gdO2SsO39pAJHwp283XgzCfFX_ZFr3F9Llwl7-w7y0tMRHs&_nc_zt=23&_nc_ht=scontent.fcrk1-4.fna&_nc_gid=q-j86jMdbRr0X_8co94bQw&oh=00_Aft8JBmD_BEvW6mdoc1TcwXgC7RlME9BusRvvJj_tl4FWQ&oe=698A6B4B",
//       ],
//       fastFactTitle: "Architectural Heritage",
//       fastFactBody: "Classic Spanish-colonial baroque facade.",
//     },
//     {
//       title: "La Sagrada Familia",
//       category: "A Sanctuary of Peace",
//       desc: "Modern architectural embrace for silent reflection.",
//       img: "https://geronatarlac.gov.ph/wp-content/uploads/2021/04/1200px-4104La_Sagrada_Familia_Parish_Church_of_Gerona_West_14.jpg",
//       subImages: [
//         "https://geronatarlac.gov.ph/wp-content/uploads/2021/04/101591625_2480167188752491_176114451072679936_n-500x667.jpg",
//         "https://geronatarlac.gov.ph/wp-content/uploads/2021/04/27500305_1210619309040625_5168841887461512854_o-500x667.jpg",
//         "https://geronatarlac.gov.ph/wp-content/uploads/2021/04/92965805_2366811846754693_4376622595756261376_n.jpg",
//       ],
//       fastFactTitle: "Modern Sanctuary",
//       fastFactBody: "Unique contemporary roofline and serene paths.",
//     },
//     {
//       title: "St. Josemaría Escrivá",
//       category: "Modern Pilgrimage",
//       desc: "Asia's first shrine dedicated to the Saint of Ordinary Life.",
//       img: "https://geronatarlac.gov.ph/wp-content/uploads/2020/12/37023034_194427647906650_2722850536557641728_o.jpg",
//       subImages: [
//         "https://scontent.fcrk1-3.fna.fbcdn.net/v/t39.30808-6/309685739_472295651494520_8042631185577958951_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeGvLUVHsR0cLtEqhizjGSCI3WGnvLh85k_dYae8uHzmTyyMazqZU04A2kGF_q4BVwwaF4sCxbPyZ_7G-Jn-_z18&_nc_ohc=sYJAiV4Ec7cQ7kNvwHho8P7&_nc_oc=AdlMoOO2BXdOm_6h5N-Xgc38ApX6wIpJoxYYcIAaTBMIO9DvcpCQ8_FDvqxHTsyCX1M&_nc_zt=23&_nc_ht=scontent.fcrk1-3.fna&_nc_gid=8QWWZEkyYVuHzx4D1VRmXA&oh=00_AfvT2m66So6A64sh5gHt7PNoAAIeSm9SF08COKF1ZmGw2A&oe=698A5CDD",
//         "https://scontent.fcrk1-4.fna.fbcdn.net/v/t39.30808-6/589209673_1294858246018259_7811904409663450683_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEZhzOoqNdSJD704veV03GtTG0G8vvcGRlMbQby-9wZGeEEarFgBtWGPnKhipWMyXaTfHFlG2ffSaXZRMt79z3Z&_nc_ohc=eEuhn1l8faQQ7kNvwFY0VQl&_nc_oc=AdlpWqPo9wVQ31c6clPDLvI3UmO6llhPSE3zo-61e3moosSR8VSb4fCxjwXeizkIMT4&_nc_zt=23&_nc_ht=scontent.fcrk1-4.fna&_nc_gid=nNZIqpGTpXGb6cJudCZYxg&oh=00_AfuRAxpdMJhX5gRbuIA17f6eF9ZXY89ieHXZbWpAkbl-Wg&oe=698A72D0",
//         "https://scontent.fcrk1-3.fna.fbcdn.net/v/t39.30808-6/588843587_1294858329351584_7013221010901533648_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFo0bYzyNaEyil3KjuxjSUqBHOmhhQcMkMEc6aGFBwyQ18qyTkv0cho2qavzIhb4GGM6sjWWPf0mtxyWCANG2QW&_nc_ohc=TBoEgIxlbj4Q7kNvwEbKX-C&_nc_oc=AdnfXgpfMM_kxx6gGPMOc5kvroxdbnUVE42bnnuH5qIQkn44xeqY50fIPNfs1QdyM3g&_nc_zt=23&_nc_ht=scontent.fcrk1-3.fna&_nc_gid=uJeFljgc7RhI7Sz_jFt-Ow&oh=00_AfuOix9htb5FO12q4rAY6KPN6QB1Z1ezYwnISxzSYQW3TA&oe=698A77EC",
//       ],
//       fastFactTitle: "A Place of Retreat",
//       fastFactBody:
//         "The shrine features beautiful outdoor drive-through stations of the cross, allowing for a unique and socially distanced prayer experience.",
//     },
//     {
//       title: "Silawan Festival",
//       category: "A Town in Bloom",
//       desc: "A celebration of light and resilient spirit.",
//       img: "https://scontent.fcrk1-2.fna.fbcdn.net/v/t39.30808-6/588246373_1221761773181588_4885668568763955987_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=110&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHvaH2_75FueZiea-ryHIbeiu06FsWh5BCK7ToWxaHkELgVtG8cNJxSVWHrDQdd-jTIcF7SIj1fljfUV0PnBEZv&_nc_ohc=z5SbkclL4O8Q7kNvwHKpEDp&_nc_oc=AdmxeAjzjRYJzrjKuo_QxIy8KxCAAWhmXUu5RleDcBKQKD1SUtFy1vBbh6ny8nw9I3U&_nc_zt=23&_nc_ht=scontent.fcrk1-2.fna&_nc_gid=EaGGvo6nttZJDJ0izJbZZA&oh=00_AfsSJmcZKA_gTI7vn3s_GL2xszeUd168QfOxhTIViWGpLg&oe=698A3ED8",
//       subImages: [
//         "https://geronatarlac.gov.ph/wp-content/uploads/2020/12/78846702_745440479288776_1624799382345875456_n-500x333.jpg",
//         "https://geronatarlac.gov.ph/wp-content/uploads/2020/12/77246356_745445849288239_7777025324432228352_n.jpg",
//         "https://scontent.fcrk1-4.fna.fbcdn.net/v/t39.30808-6/589577616_1221774586513640_3854028491944652901_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEl0tSAxAeRKqoEsLJrnoIOPF_I5IdrL688X8jkh2svryPuf6AlFt12FdpqU3v25RItOxj17_ZOFKlfP-0585kS&_nc_ohc=gXbIsZNq_CgQ7kNvwGSBJr8&_nc_oc=Adm6cwdxDyQlqG7jUwPIeBA0xs032Sb15rnFy8swaZM8_Q74tKEIjvThGtQy0080Sgc&_nc_zt=23&_nc_ht=scontent.fcrk1-4.fna&_nc_gid=D5j1rPJ47SaTan8InF14SQ&oh=00_Aft5-s8jBQr5k9dPUEqZSsj8RC4eVYY-78Ipk1dX3vh-Jw&oe=698A65E1",
//       ],
//       fastFactTitle: "Annual Highlight",
//       fastFactBody: "Celebrated every November with street dancing.",
//     },
//     {
//       title: "Belenismo",
//       category: "The Art of Devotion",
//       desc: "A breathtaking display of faith and ingenuity.",
//       img: "https://geronatarlac.gov.ph/wp-content/uploads/2022/11/312880782_437341071915531_3526031140592465969_n-1536x1023.jpg",
//       subImages: [
//         "https://scontent.fcrk1-5.fna.fbcdn.net/v/t39.30808-6/599960832_894406309599020_5977958452528105256_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEaNsqd1h01FPOFHmpAkMWd-JYYJDox7IP4lhgkOjHsg141zREuyhQlpnnS7YZ9uFgIF0TyKBSALq-CjtRFLj5y&_nc_ohc=HVs5LTlBEy0Q7kNvwHT7XOX&_nc_oc=AdnA3FvevEeb8RMxaqzcW1SGR4i10MwLZ4akgKmatJnHZrZb5yW1Ga97tp1NeSi2J_w&_nc_zt=23&_nc_ht=scontent.fcrk1-5.fna&_nc_gid=jtZ9f12xWivsVSLRlxaQtw&oh=00_Afu8Z69y6kIuZd_PN0Ib926mc9DzQmrY0PFNZYfKkBHh2A&oe=698A4EED",
//         "https://scontent.fcrk1-5.fna.fbcdn.net/v/t39.30808-6/597390838_894260676280250_3592451471984417663_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGv8PUfvOIKGKPdI3VD_UJAd2YtF-dsNaZ3Zi0X52w1pj6uWDeI9CdMDMB909YYrhC7aUN-RR7e3m_c9IIbGaUu&_nc_ohc=utbcy1TtNzwQ7kNvwEl0crb&_nc_oc=AdkCmJyYA7uOpR1AiMTbFh72LE8oRYcZ94UaLohb5CYZ_geIrPRUq9UyppgywSKlews&_nc_zt=23&_nc_ht=scontent.fcrk1-5.fna&_nc_gid=kTUN7Nk5JCwpCZwCgCX-XA&oh=00_AfseHz6fGm0n1uSJQh7tRK9cih7NPkGv14Jg8_Nuw6plrg&oe=698A42B4",
//         "https://scontent.fcrk1-2.fna.fbcdn.net/v/t39.30808-6/477449605_935023288813971_8781538891694176745_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEWN9HcOyl2FubDJE1dsW2z8_4e20PKGpHz_h7bQ8oakWiQpQ128Szr1501tvvgJdROOFviU3zgVhSVsTj3Ac1J&_nc_ohc=2XXg5gLDXfgQ7kNvwGC949Y&_nc_oc=AdnvknGNWFVpfDWtyTFzeLyQOAtpxQWRN2ouxcgo0DZm9R_2ubCcQf8AwfjncNSz64o&_nc_zt=23&_nc_ht=scontent.fcrk1-2.fna&_nc_gid=P-1Uzf6WmZX04c1u8G2Zqw&oh=00_Afunf_8EVa_xmBt41AWuIWVL8cR7r64BTDv3M5JM72PhqA&oe=698A6D78",
//       ],
//       fastFactTitle: "Christmas Capital Pride",
//       fastFactBody:
//         "Gerona is a multi-awarded participant in the province-wide Belen-making competition every December.",
//     },
//   ];

//   return (
//     <section id="places" className="bg-ocean-900">
//       <div className="relative h-screen flex items-center justify-center overflow-hidden bg-ocean-900">
//         {/* 1. Animated Background Element */}
//         <div className="absolute inset-0 z-0">
//           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-ocean-500/20 via-transparent to-transparent animate-pulse" />
//           <img
//             src="https://geronatarlac.gov.ph/wp-content/uploads/2020/12/Image-3.jpg"
//             className="w-full h-full object-cover opacity-30 scale-110 blur-[2px]"
//             alt="Background Texture"
//           />
//         </div>

//         {/* 2. The Main Content */}
//         <div className="relative z-10 text-center px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, ease: "easeOut" }}
//           >
//             <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.5em] text-ocean-accent uppercase border border-ocean-accent/30 rounded-full backdrop-blur-md">
//               Curated Experience
//             </span>

//             <h2 className="relative text-7xl md:text-[10rem] font-black text-white tracking-tighter leading-none">
//               Places <br className="md:hidden" />
//               <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white/50 to-transparent">
//                 to Visit.
//               </span>
//             </h2>

//             <motion.p
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               transition={{ delay: 0.5, duration: 1 }}
//               className="mt-8 text-blue-100/40 font-medium tracking-widest uppercase text-[10px] md:text-xs"
//             >
//               Scroll to explore the local landmarks — 01 / 05
//             </motion.p>
//           </motion.div>
//         </div>

//         {/* 3. Bottom Gradient Blend */}
//         <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-ocean-900 to-transparent z-20" />
//       </div>

//       {landmarks.map((item, index) => (
//         <PlaceCard key={index} item={item} index={index} />
//       ))}
//     </section>
//   );
// }

"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

const PlaceCard = ({ item, index }: { item: any; index: number }) => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  
  // makes it responsive, damping: 20 prevents shaking
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  
  const scale = useTransform(smoothProgress, [0, 0.5], [1.15, 1]);
  
  // Text Opacity
  const opacity = useTransform(scrollYProgress, [0.15, 0.35, 0.7, 0.9], [0, 1, 1, 0]);

  // Rolling Mini Gallery
  const xRoll = useTransform(smoothProgress, [0.2, 0.8], ["80%", "-80%"]);

  return (
    <div ref={containerRef} className="h-[250vh] relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Layer */}
        <motion.div style={{ scale }} className="absolute inset-0 z-0">
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-full object-cover brightness-[0.50]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ocean-900/30 via-transparent to-ocean-900/60" />
        </motion.div>

        {/* Main Story Content */}
        <motion.div
          style={{ opacity }}
          className="relative z-10 pt-20 h-full flex flex-col items-center justify-start px-6 text-center text-white"
        >
          <span className="px-5 py-1.5 rounded-full border border-white/20 backdrop-blur-xl text-[10px] font-black uppercase tracking-[0.4em] mb-8 bg-white/5 shadow-2xl">
            {item.category}
          </span>
          <h3 className="text-6xl md:text-9xl font-black mb-4 tracking-tighter leading-none">
            {item.title}
          </h3>
          <p className="text-lg md:text-xl font-medium text-blue-100/60 max-w-2xl leading-relaxed italic border-ocean-accent/30">
            "{item.desc}"
          </p>
        </motion.div>

        {/* ROLLING MINI GALLERY */}
        <div className="absolute bottom-1/4 w-full overflow-visible z-20 pointer-events-none">
          <motion.div
            style={{ x: xRoll, opacity }}
            className="flex gap-8 px-[10%]"
          >
            {item.subImages.map((src: string, i: number) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="flex-shrink-0 w-64 h-40 md:w-80 md:h-52 rounded-3xl overflow-hidden border-2 border-white/20 glass shadow-2xl rotate-2 group"
              >
                <img
                  src={src}
                  className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
                  alt="Detail"
                />
                <div className="absolute inset-0 bg-ocean-500/20 mix-blend-overlay" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/*Floating HUD */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-12 right-6 md:right-12 z-30 glass p-6 rounded-[2.5rem] max-w-[280px] border-white/20"
        >
          <p className="text-[10px] font-black uppercase tracking-widest text-ocean-accent mb-2">
            Fast Fact
          </p>
          <p className="text-white text-sm font-bold leading-snug">
            {item.fastFactTitle}
          </p>
          <p className="text-white/60 text-[11px] mt-2">{item.fastFactBody}</p>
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
      desc: "An 1844 cornerstone of faith, the soul of Gerona's heritage.",
      img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiF51FBy8iowGytiQGSxPYjXh-ktcwYM8-aSqaouJRVXLGDU_tMcjYS89OJwFMBe90dvTdyLebZ13hyFNu4oB-eeBYFSeXN-xWf1qc_DNsfEHHxXe7lt1XLY1xtEl9V6_cka3kP1NqtARTwRFKVES9o_7rI9y6pAqSJnTu47i0eJlkgaJXiqnYm7xSYlw/s2048/Saint%20Catherine%20of%20Alexandria%20Parish%20-%20Gerona,%20Tarlac.jpg",
      subImages: [
        "https://scontent.fcrk1-2.fna.fbcdn.net/v/t39.30808-6/593256598_1325587992912869_5474903782930946189_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGPKscwjyZRNZSi6GSsuTZNlahMlCaGHv-VqEyUJoYe_0QVXwZXDYDDC3ee3ve2d3Qao__RALbTM6_JWSrIsbHN&_nc_ohc=ZpwSI6PjTLYQ7kNvwFI6nWi&_nc_oc=AdmMAoQFDmn5lFjl0BkwQHGRWlECdXuGdChsBRnAY91Hr_nrLBPtmDomc_3JXqzTb5s&_nc_zt=23&_nc_ht=scontent.fcrk1-2.fna&_nc_gid=NMPJlVpAKDk-zMKv9B4WLw&oh=00_Afv-XDCmPBkaYAJGRiWKKE-ohcSTNjzwhXxrKbRtWrqnDg&oe=698A53EB",
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhoravQOCV4V5Gvxtb1TPRKenglOMrS7pAKJQKH1haTV5ttqPgiO3dygBcOSCQz2DzOU6-Gf5ZhYzvO63CBEUw_U-5uORmioFaPjvCRfbwUP9sIlACWd4xiwhF58vo55x1LhLji23tEI7R8caQoL7L2lyZNI2gp9J7038qBucizXdROVWzW2yKhd7AegQ/s1080/Saint%20Catherine%20of%20Alexandria%20Parish%20-%20Gerona,%20Tarlac%20-%20Altar.jpg",
        "https://scontent.fcrk1-4.fna.fbcdn.net/v/t39.30808-6/594965337_1325597462911922_6796891635602373441_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGZmICL5yf9pBfs7gmRgM542Pv_XkdrhWPY-_9eR2uFY2JdPashxXMfNSQjdRTfwyobYADvqC7qIXxi8qauzDFz&_nc_ohc=kL6Gr9mcFx4Q7kNvwFOqkI7&_nc_oc=AdkSmbkjrPhq_J4FkzO9gdO2SsO39pAJHwp283XgzCfFX_ZFr3F9Llwl7-w7y0tMRHs&_nc_zt=23&_nc_ht=scontent.fcrk1-4.fna&_nc_gid=q-j86jMdbRr0X_8co94bQw&oh=00_Aft8JBmD_BEvW6mdoc1TcwXgC7RlME9BusRvvJj_tl4FWQ&oe=698A6B4B",
        "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepkTzoAvLJz2dYgpKGbSoOJdsW4PW0EXTcZ-d5APR6EELIXjTQW8f9n5e3804AC1LQErc7zGfaBb08_2cB2rsYSgitWcUu537jziBT_XeRV1oIFXsUYe2B96ZNpbZkbgDRQCMyKng=s1360-w1360-h1020-rw"],
      fastFactTitle: "Architectural Heritage",
      fastFactBody: "Classic Spanish-colonial baroque facade.",
    },
    {
      title: "La Sagrada Familia",
      category: "A Sanctuary of Peace",
      desc: "Modern architectural embrace for silent reflection.",
      img: "https://geronatarlac.gov.ph/wp-content/uploads/2021/04/1200px-4104La_Sagrada_Familia_Parish_Church_of_Gerona_West_14.jpg",
      subImages: [
        "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerpCRSdpAeVPK5IDDXahy9kwKzCShLQl63P0LLTsbnjdXyA6YBiPmUNSjLGuZBaB_aig2ifg-YU0K_ebT0oAhatHNIitmD4bjIzgOCxGVjZBieTkB_NUqme8r65N5YB9c5XKic=s1360-w1360-h1020-rw",
        "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqZdOKpNSqxGvjQwSVmbBVXCMaLVYtJeNGdk62ZjmrxaEJGNh2-AScHGkQn3q3RfVGGTXDea_jo0uMD9wylK0pV0qGE8XbnVFahE-uys6u3Jkdy7ZVl4NS31bWB4d0eHRr8_ydYHQ=s1360-w1360-h1020-rw",
        "https://lh3.googleusercontent.com/gps-cs-s/AHVAweptFK_j9zh91yCtHBl4N8IRqn5hNpCt2zMP2kpXIxCDs3L7eiPfXYkwWC0Q-6WoJICtXFZbvPdflEFmd2ZhkV3v1QJGmbK6Y8mue5UHKz79H7HNUyElvc5bnGyy5xmATXsLKBLt=s1360-w1360-h1020-rw",
        "https://geronatarlac.gov.ph/wp-content/uploads/2021/04/92965805_2366811846754693_4376622595756261376_n.jpg",
      ],
      fastFactTitle: "Modern Sanctuary",
      fastFactBody: "Unique contemporary roofline and serene paths.",
    },
    {
      title: "St. Josemaría Escrivá",
      category: "Modern Pilgrimage",
      desc: "Asia's first shrine dedicated to the Saint of Ordinary Life.",
      img: "https://geronatarlac.gov.ph/wp-content/uploads/2020/12/37023034_194427647906650_2722850536557641728_o.jpg",
      subImages: [
        "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerCdfFFuyE6ZF5lUHYzWbbzUZOEybnUuIn8Gw43QJfuu1xFvLMQAyE2WUCnSZb5z52Gy5A9y6USLgVhgYOR6Ox0dtAuKPpwX20lmuEVSmqd9b2ZfGrx7gi4gxoWCjrZjKnhMfim=w360-h270-k-no",
        "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepI8lWr9B8BAD6iO3Dlc75xy05gVj5Izw2x0bRohgRqTIMfiugmOvOhsiwuQhhRG1xY7ZiQkTDQo_mp5UvlsSd5P1-YQu6Xi0tYCj9DRtOAYSziOVQdxVkoouQ7jzHrWiNvte9i=w203-h270-k-no",
        "https://lh3.googleusercontent.com/gps-cs-s/AHVAweq2mnhVRKlRFvpQVKLxXzJ1-ZyIZNZYVWno0gP2Pd_71QMTwfElfzoW3wIl6Yin893mGQ6B57g13gexZEzcMUzJbs2fJD0N9VpW7BgOSRCVL1v5SUnfIWtP7UWKo1PaVHO_g7OJ=w203-h152-k-no",
        "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepIVPCyR5YR43n_shi0ylpT7FQh_M7MjDpaWmU3gMn4G05jFkHaFWR00h3vNLpziQqoxqQHxIj0qD1Zgfr3OxwgEc4oKEH-Xk-pKV-aPa3HR__iIMfiwdtWsZ-tymydVJ0QMmOY=w203-h114-k-no",
      ],
      fastFactTitle: "A Place of Retreat",
      fastFactBody: "The shrine features beautiful outdoor drive-through stations.",
    },
    {
      title: "Silawan Festival",
      category: "A Town in Bloom",
      desc: "A celebration of light and resilient spirit.",
      img: "https://geronatarlac.gov.ph/wp-content/uploads/2020/12/77246356_745445849288239_7777025324432228352_n.jpg",
      subImages: [
        "https://geronatarlac.gov.ph/wp-content/uploads/2020/12/78846702_745440479288776_1624799382345875456_n-500x333.jpg",
        "https://geronatarlac.gov.ph/wp-content/uploads/2020/12/77246356_745445849288239_7777025324432228352_n.jpg",
        "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepQ8AO55ssZaSZkt_7RPP1fT5fvYMJklXiM0uCaVOI2WmI4P9dCaHMgNHv02rcKEsoSyRVvGhMhTIlmFeiQpkFRXvGvRnuZG48biufdoRShpmjISxCp5cZ5HSdY7BWflqeXk8XSUw=w203-h152-k-no",
        "https://scontent.fcrk1-4.fna.fbcdn.net/v/t39.30808-6/589577616_1221774586513640_3854028491944652901_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEl0tSAxAeRKqoEsLJrnoIOPF_I5IdrL688X8jkh2svryPuf6AlFt12FdpqU3v25RItOxj17_ZOFKlfP-0585kS&_nc_ohc=gXbIsZNq_CgQ7kNvwGSBJr8&_nc_oc=Adm6cwdxDyQlqG7jUwPIeBA0xs032Sb15rnFy8swaZM8_Q74tKEIjvThGtQy0080Sgc&_nc_zt=23&_nc_ht=scontent.fcrk1-4.fna&_nc_gid=D5j1rPJ47SaTan8InF14SQ&oh=00_Aft5-s8jBQr5k9dPUEqZSsj8RC4eVYY-78Ipk1dX3vh-Jw&oe=698A65E1",
      ],
      fastFactTitle: "Annual Highlight",
      fastFactBody: "Celebrated every November with street dancing.",
    },
    {
      title: "Belenismo",
      category: "The Art of Devotion",
      desc: "A breathtaking display of faith and ingenuity.",
      img: "https://geronatarlac.gov.ph/wp-content/uploads/2022/11/312880782_437341071915531_3526031140592465969_n-1536x1023.jpg",
      subImages: [
       "https://scontent.fcrk1-5.fna.fbcdn.net/v/t39.30808-6/599960832_894406309599020_5977958452528105256_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEaNsqd1h01FPOFHmpAkMWd-JYYJDox7IP4lhgkOjHsg141zREuyhQlpnnS7YZ9uFgIF0TyKBSALq-CjtRFLj5y&_nc_ohc=HVs5LTlBEy0Q7kNvwHT7XOX&_nc_oc=AdnA3FvevEeb8RMxaqzcW1SGR4i10MwLZ4akgKmatJnHZrZb5yW1Ga97tp1NeSi2J_w&_nc_zt=23&_nc_ht=scontent.fcrk1-5.fna&_nc_gid=jtZ9f12xWivsVSLRlxaQtw&oh=00_Afu8Z69y6kIuZd_PN0Ib926mc9DzQmrY0PFNZYfKkBHh2A&oe=698A4EED",
        "https://scontent.fcrk1-5.fna.fbcdn.net/v/t39.30808-6/597390838_894260676280250_3592451471984417663_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGv8PUfvOIKGKPdI3VD_UJAd2YtF-dsNaZ3Zi0X52w1pj6uWDeI9CdMDMB909YYrhC7aUN-RR7e3m_c9IIbGaUu&_nc_ohc=utbcy1TtNzwQ7kNvwEl0crb&_nc_oc=AdkCmJyYA7uOpR1AiMTbFh72LE8oRYcZ94UaLohb5CYZ_geIrPRUq9UyppgywSKlews&_nc_zt=23&_nc_ht=scontent.fcrk1-5.fna&_nc_gid=kTUN7Nk5JCwpCZwCgCX-XA&oh=00_AfseHz6fGm0n1uSJQh7tRK9cih7NPkGv14Jg8_Nuw6plrg&oe=698A42B4",
        "https://scontent.fcrk1-2.fna.fbcdn.net/v/t39.30808-6/477449605_935023288813971_8781538891694176745_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEWN9HcOyl2FubDJE1dsW2z8_4e20PKGpHz_h7bQ8oakWiQpQ128Szr1501tvvgJdROOFviU3zgVhSVsTj3Ac1J&_nc_ohc=2XXg5gLDXfgQ7kNvwGC949Y&_nc_oc=AdnvknGNWFVpfDWtyTFzeLyQOAtpxQWRN2ouxcgo0DZm9R_2ubCcQf8AwfjncNSz64o&_nc_zt=23&_nc_ht=scontent.fcrk1-2.fna&_nc_gid=P-1Uzf6WmZX04c1u8G2Zqw&oh=00_Afunf_8EVa_xmBt41AWuIWVL8cR7r64BTDv3M5JM72PhqA&oe=698A6D78",
      ],
      fastFactTitle: "Christmas Pride",
      fastFactBody: "Gerona is a multi-awarded participant in Belenismo.",
    },
  ];

  return (
    <section id="places" className="bg-ocean-900">
      <div className="relative h-screen flex items-center justify-center overflow-hidden bg-ocean-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-ocean-500/20 via-transparent to-transparent animate-pulse" />
          <img
            src="https://scontent.fmnl13-3.fna.fbcdn.net/v/t39.30808-6/482063177_638718879113360_4276205203830857712_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeE6P0z_ZfaLTw58qwarTMJwJIBc2ynKaKIkgFzbKcpooizdpMz0Y5PrFgtqpZjewX17M1jQpJ4zfOAnZ0X90uUY&_nc_ohc=80GPK1mR6a0Q7kNvwGJjTch&_nc_oc=AdkNDNzdbc9eiIdaT7Pc04JS2i-GeMju0xoRRf474azkwFKAg7iJa3bSULeYScSxjK9eOLu0LSYs40YfsgpTultd&_nc_zt=23&_nc_ht=scontent.fmnl13-3.fna&_nc_gid=5atj5GBCjlEqZSIJmQG6sg&oh=00_AfuBZiXUPvdH62u75oh9K9wPOxYqi1f8uROP0pUk5guhVg&oe=698BA4BC"
            className="w-full h-full object-cover opacity-30 scale-110 blur-[2px]"
            alt="Background Texture"
          />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.5em] text-ocean-accent uppercase border border-ocean-accent/30 rounded-full backdrop-blur-md">
              Curated Experience
            </span>

            <h3 className="relative text-7xl md:text-[10rem] font-black text-white tracking-tighter leading-none">
              Places <br className="md:hidden" />
              
                to Visit.
           
            </h3>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-8 text-blue-100/40 font-medium tracking-widest uppercase text-[10px] md:text-xs"
            >
              Scroll to explore the local landmarks — 01 / 05
            </motion.p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-ocean-900 to-transparent z-20" />
      </div>

      {landmarks.map((item, index) => (
        <PlaceCard key={index} item={item} index={index} />
      ))}
    </section>
  );
}