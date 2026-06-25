import { ReactNode } from "react";
import { motion } from "motion/react";
import { Heart, Landmark, Compass, Sparkles } from "lucide-react";

interface TimelineNode {
  id: number;
  title: string;
  date: string;
  desc: string;
  icon: ReactNode;
}

const TIMELINE_NODES: TimelineNode[] = [
  {
    id: 1,
    title: "Pertama Bertemu",
    date: "Agustus 2020",
    desc: "Pertemuan pertama kami bersemi di ranah istimewa Yogyakarta, dipertemukan secara tidak sengaja dalam sebuah forum pameran batik klasik nusantara.",
    icon: <Landmark className="w-4 h-4 text-gold" />,
  },
  {
    id: 2,
    title: "Menjalin Komitmen",
    date: "Desember 2022",
    desc: "Menyadari keselarasan hati dan cita-cita pengabdian bersama, kami melangkah mantap menjalin ikatan komitmen emosional yang tulus.",
    icon: <Compass className="w-4 h-4 text-gold" />,
  },
  {
    id: 3,
    title: "Lamaran (Khithbah)",
    date: "25 April 2026",
    desc: "Dengan restu agung dari kedua belah orang tua, kami menyatukan niat dalam ikatan lamaran resmi, menyatukan keluarga besar untuk menempuh gerbang takdir.",
    icon: <Sparkles className="w-4 h-4 text-gold" />,
  },
  {
    id: 4,
    title: "Hari Kebahagiaan",
    date: "12 Desember 2026",
    desc: "Hari suci yang dinantikan tiba. Di hadapan Allah SWT, kami mengukuhkan janji sehidup semati dalam mengarungi biduk pernikahan berdua.",
    icon: <Heart className="w-4 h-4 text-gold fill-gold" />,
  },
];

export default function TimelineSection() {
  return (
    <section id="timeline" className="py-20 md:py-28 bg-bg relative overflow-hidden">
      {/* Background Batik decoration */}
      <div className="absolute inset-0 batik-pattern-bg pointer-events-none opacity-[0.03] mix-blend-multiply"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-20">
          <p className="text-xs text-muted uppercase tracking-[0.3em]">
            KISAH KAMI
          </p>
          <h3 className="font-display text-3xl md:text-4xl text-maroon mt-2 font-medium">
            Mengarungi <span className="italic">Cerita Cinta</span>
          </h3>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4"></div>
        </div>

        {/* Timeline Path Container */}
        <div className="relative mt-12 font-body">
          {/* Vertical Backbone Line (Centered on Desktop, left for mobile) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1.5px] bg-gold/30 -translate-x-1/2"></div>

          <div className="space-y-12 md:space-y-20">
            {TIMELINE_NODES.map((node, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={node.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:row-reverse" : "md:flex-row-reverse"
                  } justify-between md:items-center`}
                >
                  {/* Central Node Dot Icon */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-surface border border-gold flex items-center justify-center z-10 shadow-md">
                    {node.icon}
                  </div>

                  {/* Empty spacer for alignment on desktop */}
                  <div className="hidden md:block w-5/12"></div>

                  {/* Content Card Side */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40, y: 15 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`w-full md:w-5/12 pl-12 md:pl-0 ${
                      isEven ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <div className="bg-surface/85 border border-stroke rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 relative">
                      {/* Stylized tiny speech triangle overlay */}
                      <div
                        className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-surface border-y border-stroke rotate-45 z-0 ${
                          isEven
                            ? "-right-1.5 border-r border-t-0"
                            : "-left-1.5 border-l border-b-0"
                        }`}
                      ></div>

                      <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full">
                        {node.date}
                      </span>
                      <h4 className="font-display italic text-xl md:text-2xl text-maroon font-bold mt-3 mb-2">
                        {node.title}
                      </h4>
                      <p className="text-xs md:text-sm text-text-primary/95 leading-relaxed">
                        {node.desc}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
