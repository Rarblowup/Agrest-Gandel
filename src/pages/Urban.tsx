import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Urban() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-paper text-ink"
      ref={containerRef}
    >
      <div className="h-[90svh] w-full relative overflow-hidden flex flex-col justify-end p-6 md:p-24 pb-32">
         <motion.div style={{ y: yParallax, scale: scaleImage }} className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=2560" 
              className="w-full h-full object-cover filter grayscale brightness-50"
              alt="Urban Architecture"
            />
         </motion.div>

         <div className="relative z-10 text-white max-w-[1600px] mx-auto w-full">
            <h1 className="text-[10px] uppercase tracking-[0.3em] font-semibold text-white/50 mb-8">Urban Planning</h1>
            <motion.h2 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-serif text-[10vw] md:text-[8vw] leading-[0.85] font-light mb-8 uppercase"
            >
              The Vision<br/><span className="italic opacity-80 pl-12 md:pl-24 block text-stone">Plan.</span>
            </motion.h2>
         </div>
      </div>

      {/* Philosophy Section */}
      <div className="py-24 md:py-48 px-6 md:px-24 max-w-[1600px] mx-auto relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
           <div className="space-y-12">
             <h3 className="font-serif text-3xl md:text-5xl font-light text-balance leading-[1.3]">
               Applying massive scale thinking to metropolitan infrastructures.
             </h3>
             <div className="h-[1px] w-24 bg-ink/20" />
           </div>
           <div className="text-sm leading-[2.2] tracking-wide text-ink/70 flex flex-col gap-12">
             <p className="italic">
               "We integrate infrastructure, semiotics, and public space to create cohesive urban narratives. Finding the intersection between civic duty, communal movement, and structural endurance."
             </p>
             <p>
               Our vision planning framework breaks the city down into distinct cinematic chapters, turning thoroughfares into corridors of social exchange, and reshaping metropolitan centers as well as reinvigorating smaller towns.
             </p>
           </div>
        </div>
      </div>

      {/* Urban Projects Subview */}
      <section className="py-32 bg-ink text-paper px-6 md:px-24">
         <div className="max-w-[1600px] mx-auto">
            <h2 className="text-[10px] uppercase tracking-[0.5em] font-bold text-stone/30 mb-24">Metropolitan Scales</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
               <UrbanProjectCard 
                 title="Des Moines Vision" 
                 desc="A comprehensive reading of the city plan to identify new civic corridors."
                 year="1995-Present"
               />
               <UrbanProjectCard 
                 title="Shanghai Tech-Hub" 
                 desc="Designing the narrative of movement for a 2 million square foot industrial park."
                 year="2012"
               />
               <UrbanProjectCard 
                 title="Brooklyn Resilience" 
                 desc="Mapping the social field of public housing to integrate green infrastructure."
                 year="2018"
               />
               <UrbanProjectCard 
                 title="Milan Expo Corridor" 
                 desc="Theoretical mapping of temporal architectural interventions."
                 year="2015"
               />
            </div>
         </div>
      </section>

      {/* Methodology Callout */}
      <section className="py-48 px-6 md:px-24 text-center bg-stone/5">
         <div className="max-w-2xl mx-auto space-y-12">
            <h2 className="font-serif text-4xl md:text-5xl font-light italic">Transcription of metropolitan form into narrative structure.</h2>
            <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-ink/40">The Urban Text / 1980 - 2026</p>
         </div>
      </section>
    </motion.div>
  );
}

function UrbanProjectCard({ title, desc, year }: { title: string, desc: string, year: string }) {
  return (
    <div className="group border-b border-paper/10 pb-12 cursor-default">
      <div className="flex justify-between items-baseline mb-6">
        <h4 className="font-serif text-3xl md:text-4xl font-light italic group-hover:text-stone transition-colors">{title}</h4>
        <span className="text-xs font-mono opacity-30">{year}</span>
      </div>
      <p className="text-sm font-light text-paper/50 leading-relaxed max-w-md">{desc}</p>
    </div>
  );
}
