import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-paper text-ink"
      ref={containerRef}
    >
      <div className="pt-48 px-6 md:px-24 max-w-[1800px] mx-auto pb-48">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[10vw] md:text-[8vw] leading-[0.85] tracking-tighter mb-24 uppercase"
        >
          Trans<br />
          <span className="italic font-light opacity-80 indent-12 md:indent-24 block">Disciplinary</span>
        </motion.h1>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 items-start">
          <div className="md:col-span-5 h-[60vh] overflow-hidden rounded-t-full bg-stone/20 relative">
             <motion.img 
               style={{ y: yImage }}
               src="https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&q=80&w=1600"
               className="absolute inset-0 w-full h-[120%] object-cover filter grayscale"
               alt="Studio"
             />
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7 flex flex-col justify-center h-full pt-12 md:pt-24"
          >
            <h2 className="text-[11px] uppercase tracking-[0.3em] font-semibold text-ink/40 mb-12">The Practice / Est. 1980</h2>
            <div className="text-xl md:text-3xl font-serif font-light leading-[1.6] text-balance mb-16">
              Founded by Diana Agrest and Mario Gandelsonas, the firm operates across multiple scales, specializing in Urban Design & Master Planning, Building Design, and Residential Architecture.
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm leading-[2] tracking-wide text-ink/70">
              <p>
                A significant portion of our work focuses on social and community-oriented infrastructure, creating safe gathering places with computer centers, athletic facilities, and spaces for creative activities.
              </p>
              <p>
                Our theoretical research incorporates fields like semiotics, film, and social/environmental studies. The firm's work has been shown at major museums including MoMA and the San Francisco Museum of Modern Art.
              </p>
            </div>

            <div className="mt-24 border-t border-ink/10 pt-12">
               <Link to="/theory" className="flex gap-6 items-center group cursor-pointer w-fit">
                 <span className="font-serif text-2xl uppercase tracking-widest group-hover:mr-4 transition-all duration-500">Explore Theoretical Contributions</span>
                 <ArrowRight size={24} className="opacity-0 -ml-8 group-hover:opacity-100 group-hover:ml-0 transition-all duration-500 text-ink/40"/>
               </Link>
            </div>
          </motion.div>
        </div>

        {/* Founders Section */}
        <section className="py-48 grid grid-cols-1 md:grid-cols-2 gap-24 border-t border-ink/5 mt-48">
          <FounderCard 
            name="Diana Agrest" 
            role="Founding Partner" 
            bio="Renowned for her work in architecture and urbanism, her research explores the intersection of nature, semiotics, and film."
          />
          <FounderCard 
            name="Mario Gandelsonas" 
            role="Founding Partner" 
            bio="A lead theorist in urban design, specializing in metropolitan architecture and the semiotical analysis of city plans."
          />
        </section>

        {/* Exhibitions Section */}
        <section className="py-48 border-t border-ink/5">
           <h2 className="text-[11px] uppercase tracking-[0.3em] font-semibold text-ink/40 mb-12">Selected Exhibitions</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-12">
              <ExhibitionItem museum="MoMA" project="The Un-Private House" year="1999" />
              <ExhibitionItem museum="SFMoMA" project="Architecture & Theory" year="2005" />
              <ExhibitionItem museum="Center for Architecture" project="Metropolitan Visions" year="2012" />
              <ExhibitionItem museum="Triennale di Milano" project="Urban Interventions" year="2015" />
           </div>
        </section>
      </div>
    </motion.div>
  );
}

function FounderCard({ name, role, bio }: { name: string, role: string, bio: string }) {
  return (
    <div className="space-y-6">
      <h3 className="font-serif text-5xl md:text-7xl font-light italic">{name}</h3>
      <p className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-40">{role}</p>
      <p className="text-sm font-light leading-loose text-ink/60 max-w-md">{bio}</p>
    </div>
  );
}

function ExhibitionItem({ museum, project, year }: { museum: string, project: string, year: string }) {
  return (
    <div className="flex justify-between items-end border-b border-ink/10 pb-6 group cursor-default">
       <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase font-bold tracking-widest text-stone">{museum}</span>
          <span className="font-serif text-2xl group-hover:italic transition-all">{project}</span>
       </div>
       <span className="text-xs font-mono opacity-30">{year}</span>
    </div>
  );
}
