import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

const EXHIBITIONS = [
  { institution: "Museum of Modern Art (MoMA)", location: "New York", year: "1999", title: "The Un-Private House" },
  { institution: "SFMOMA", location: "San Francisco", year: "2001", title: "Matters of Fact" },
  { institution: "Venice Biennale", location: "Venice, Italy", year: "2004", title: "Metamorph" },
  { institution: "Centre Pompidou", location: "Paris", year: "2010", title: "Urban Diagrams" }
];

const RESEARCH_AREAS = [
  {
    title: "Semiotics and Urbanism",
    desc: "A fundamental exploration of how urban forms act as signs and signifiers within a socio-linguistic framework. This research focuses on the 'reading' of the metropolitan text.",
    icon: "Σ"
  },
  {
    title: "The Cinematic City",
    desc: "Examining the intersection of filmic narrative and architectural sequence. Our work treats the urban experience as a montage of spaces, where movement creates meaning.",
    icon: "▣"
  },
  {
    title: "Socio-Environmental Resiliency",
    desc: "Investigating the architectural response to fluctuating environments and social densities, moving beyond sustainability into social infrastructure.",
    icon: "◬"
  }
];

export default function Theory() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-paper text-ink selection:bg-ink selection:text-paper"
    >
      {/* HERO SECTION */}
      <section className="min-h-screen relative flex items-center px-6 md:px-24 pt-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-stone/5 -z-10 flex items-center justify-center p-48">
          <div className="text-[60vw] font-serif italic text-ink/5 select-none translate-x-24">T</div>
        </div>
        
        <div className="max-w-4xl relative z-10">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[10vw] md:text-[8vw] leading-[0.8] tracking-tighter uppercase mb-24"
          >
            Theoretical<br/>
            <span className="italic block pl-12 md:pl-32 opacity-70">Contributions</span>
          </motion.h1>

          <div className="flex flex-col md:flex-row gap-12 border-l border-ink/10 pl-8">
            <p className="text-xl md:text-2xl font-light leading-relaxed text-ink/60 max-w-2xl italic">
              "Architecture is not just about the creation of objects, but the construction of knowledge and the interpretation of the city as a complex machine of signs."
            </p>
          </div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-6 md:left-24 flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold opacity-30"
        >
          Research Sections <ArrowDown size={14} />
        </motion.div>
      </section>

      {/* RESEARCH AREAS */}
      <section className="py-24 md:py-48 px-6 md:px-24 bg-ink text-paper">
        <div className="max-w-[1600px] mx-auto">
          <h2 className="text-[10px] uppercase tracking-[0.5em] font-bold text-stone/30 mb-24">Transdisciplinary Inquiry</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-32">
            {RESEARCH_AREAS.map((area, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="text-5xl md:text-7xl font-serif italic text-stone/20">{area.icon}</div>
                <h3 className="font-serif text-3xl md:text-4xl font-light italic">{area.title}</h3>
                <p className="text-sm md:text-base font-light leading-loose text-stone/50 tracking-wide">
                  {area.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXHIBITIONS & INSTITUTIONS */}
      <section className="py-24 md:py-48 px-6 md:px-24">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row gap-16 md:gap-32">
          <div className="md:w-1/3">
            <h2 className="text-[10px] uppercase tracking-[0.5em] font-bold text-ink/30 mb-8">Selected Exhibitions</h2>
            <p className="text-3xl md:text-5xl font-serif font-light italic leading-tight text-ink/80">
              Institutional dissemination of theoretical research.
            </p>
          </div>
          <div className="md:w-2/3 space-y-12">
            {EXHIBITIONS.map((ex, i) => (
              <div key={i} className="group border-b border-ink/5 pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-ink/40 mb-2">{ex.institution}</h4>
                  <h3 className="font-serif text-2xl md:text-4xl font-light group-hover:italic transition-all duration-300">{ex.title}</h3>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-widest font-mono text-ink/30">{ex.location}</p>
                  <p className="text-2xl font-serif italic">{ex.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICATIONS */}
      <section className="py-24 md:py-48 px-6 md:px-24 bg-stone/5 border-y border-ink/5">
        <div className="max-w-[1600px] mx-auto text-center">
           <h2 className="text-[10px] uppercase tracking-[0.5em] font-bold text-ink/30 mb-24">Foundational Texts</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-24 text-left">
              <div className="p-12 md:p-24 border border-ink/10 rounded-2xl bg-paper shadow-2xl space-y-8">
                 <span className="block text-[10px] font-mono tracking-widest text-ink/40 uppercase">Publication / MoMA</span>
                 <h3 className="font-serif text-3xl md:text-5xl font-light leading-tight italic">"The Making of an Avant-Garde"</h3>
                 <p className="text-sm font-light text-ink/60 leading-relaxed max-w-md italic">
                   A comprehensive study on the Institute for Architecture and Urban Studies (IAUS) and the figures who defined contemporary theory.
                 </p>
                 <div className="h-[1px] w-12 bg-ink/20" />
                 <p className="text-xs uppercase font-bold tracking-[0.3em]">By Diana Agrest</p>
              </div>
              <div className="p-12 md:p-24 border border-ink/10 rounded-2xl bg-paper shadow-2xl space-y-8">
                 <span className="block text-[10px] font-mono tracking-widest text-ink/40 uppercase">Publication / Yale Press</span>
                 <h3 className="font-serif text-3xl md:text-5xl font-light leading-tight italic">"The Urban Text"</h3>
                 <p className="text-sm font-light text-ink/60 leading-relaxed max-w-md italic">
                   A seminal work exploring the semiotic reading of Des Moines and the transcription of metropolitan form into narrative structure.
                 </p>
                 <div className="h-[1px] w-12 bg-ink/20" />
                 <p className="text-xs uppercase font-bold tracking-[0.3em]">By Mario Gandelsonas</p>
              </div>
           </div>
        </div>
      </section>

      {/* FINAL TRANS-CTA */}
      <section className="py-48 px-6 md:px-24 text-center">
         <h2 className="font-serif text-4xl md:text-6xl font-light mb-12">Architecture as Theoretical Praxis.</h2>
         <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-ink/40">Established New York / 1980</p>
      </section>
    </motion.div>
  );
}
