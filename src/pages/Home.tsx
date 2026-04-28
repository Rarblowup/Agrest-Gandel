import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';
import Scene from '../components/Scene';
import { ArrowRight, Plus, Minus, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const yOffset = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const bgTextY = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const gradientY = useTransform(scrollYProgress, [0, 0.4], ["0%", "-100%"]);
  const gradientOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <div ref={containerRef} className="relative bg-paper text-ink selection:bg-ink selection:text-paper">
      {/* SECTION 1: HERO (3D) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="w-full h-full [&>canvas]:contrast-[1.1] [&>canvas]:brightness-[0.9] [&>canvas]:saturate-[0.8] [&>canvas]:transition-all [&>canvas]:duration-1000">
          <Scene scrollProgress={scrollYProgress} />
        </div>
      </div>

      {/* Cinematic Gradient Overlay */}
      <motion.div 
        style={{ y: gradientY, opacity: gradientOpacity }}
        className="fixed inset-0 z-[1] pointer-events-none bg-gradient-to-b from-ink via-ink/90 to-transparent" 
      />

      {/* Floating Background Text */}
      <motion.div 
        style={{ opacity: heroOpacity, y: bgTextY }}
        className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden"
      >
        <h2 className="text-[25vw] font-serif font-black italic text-paper/5 select-none leading-none whitespace-nowrap">
          AGREEST & GANDELSONAS
        </h2>
      </motion.div>

      <section className="relative h-[150svh] w-full flex flex-col justify-end p-6 md:p-12 pointer-events-none mb-48">
        <motion.div 
          style={{ opacity: heroOpacity, y: yOffset }}
          className="relative z-10 text-white pb-12 mix-blend-difference"
        >
          <div className="flex items-center gap-4 mb-4">
             <div className="h-[1px] w-12 bg-white/50" />
             <span className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-60">Established New York / 1980</span>
          </div>
          <h1 className="font-serif text-[10vw] md:text-[6vw] leading-[0.8] tracking-tighter mb-6 uppercase flex flex-col">
            <span>Vision</span>
            <span className="italic font-light opacity-90 indent-12 md:indent-24">Planning</span>
          </h1>
          <div className="flex flex-col md:flex-row gap-6 md:gap-24 uppercase tracking-[0.15em] text-xs font-medium border-t border-white/10 pt-6 max-w-4xl">
            <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-white/30 rounded-full" /> Architecture & Urban Design.</p>
            <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-white/30 rounded-full" /> New York-based partnership.</p>
          </div>
        </motion.div>
      </section>

      {/* Main Content Background Wrapper */}
      <div className="relative z-10 bg-paper/95 backdrop-blur-3xl rounded-t-[4rem] shadow-[0_-50px_100px_rgba(0,0,0,0.1)]">
        
        {/* SECTION 2: THE PRACTICE */}
        <section className="min-h-screen flex flex-col justify-center py-32 md:py-48 px-6 md:px-24 border-b border-ink/5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-24 w-full max-w-[1600px] mx-auto">
            <div className="md:col-span-4">
              <h2 className="text-[10px] uppercase tracking-[0.4em] font-semibold text-ink/30 mt-2">The Practice / 1980</h2>
            </div>
            <div className="md:col-span-8 max-w-4xl">
              <motion.p 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.1] text-balance font-light mb-16 md:mb-24"
              >
                Architecture as a <span className="italic">critical intervention</span> in the urban fabric.
              </motion.p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 text-sm leading-[2.2] tracking-wide text-ink/70">
                <p>
                  Diana Agrest and Mario Gandelsonas have built a practice that transcends traditional building boundaries. We believe architecture is not a static object but a dynamic force that shapes societal behavior and metropolitan consciousness.
                </p>
                <p>
                  Our work represents a rare fusion of intense theoretical research and large-scale practical execution, from the halls of MoMA to the streets of New York City and beyond.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: PHILOSOPHY */}
        <section className="py-32 md:py-48 px-6 md:px-24 bg-ink text-paper rounded-3xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none overflow-hidden">
             <div className="text-[40vw] font-serif font-black italic translate-x-20 leading-none">&</div>
          </div>
          <div className="max-w-[1600px] mx-auto relative z-10">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-semibold text-stone/40 mb-16 md:mb-24">Core Philosophy</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
              <div className="space-y-8 md:space-y-12">
                <h3 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light italic text-stone">Transdisciplinary.</h3>
                <p className="text-lg md:text-xl font-light leading-relaxed text-stone/80">
                  Semiotics, Film, and Environment. We don't just design buildings; we design narratives of space.
                </p>
              </div>
              <div className="flex flex-col justify-end gap-8 md:gap-12">
                <div className="border-l-2 border-stone/20 pl-6 md:pl-8 py-4">
                   <p className="text-xs md:text-sm italic font-light leading-loose text-stone/60">
                     "The urban space is a collective memory, a palimpsest of historical moments translated into physical form."
                   </p>
                   <span className="block mt-4 text-[9px] uppercase font-bold tracking-widest text-stone">— Diana Agrest</span>
                </div>
                <Link to="/about" className="inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-stone transition-colors group">
                  Explore Theory <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: SELECTED WORK PREVIEW */}
        <section className="py-32 md:py-64 px-6 md:px-24 max-w-[1600px] mx-auto overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-32 border-b border-ink/5 pb-12">
            <h3 className="font-serif text-4xl md:text-7xl lg:text-8xl font-light tracking-tighter uppercase leading-none mb-8 md:mb-0">Portfolio<br/><span className="italic pl-6 md:pl-48">Inquiry</span></h3>
            <Link to="/buildings" className="text-[10px] font-bold uppercase tracking-[0.4em] text-ink/40 hover:text-ink transition-colors pb-4 group">
              View All Works <ArrowRight size={12} className="inline ml-2 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-32">
            <div className="md:col-span-12">
               <ProjectFullWidth 
                 projectId="breukelen-houses"
                 title="Breukelen Houses" 
                 category="Community Center"
                 desc="A major architectural intervention in Brooklyn providing safe gathering and education spaces for local residents."
                 image="https://images.unsplash.com/photo-1549886478-4330fd8ca37b?auto=format&fit=crop&q=80&w=1600"
               />
            </div>
          </div>
        </section>

        {/* SECTION 5: TIMELINE / LEGACY */}
        <section className="py-32 md:py-48 px-6 md:px-24 bg-stone/10 border-y border-ink/5 overflow-hidden">
          <div className="max-w-[1600px] mx-auto">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-semibold text-ink/30 mb-16 md:mb-24">The Legacy / 40+ Years</h2>
            <div className="space-y-16 md:space-y-32">
               <TimelineItem year="1980" title="Establishment" desc="Agrest and Gandelsonas Architects founded in New York City with a mission to fuse urban theory with practice." />
               <TimelineItem year="1999" title="MoMA Exhibition" desc="The firm's work is included in 'The Un-Private House' exhibition at the Museum of Modern Art, NY." />
               <TimelineItem year="2018" title="Breukelen Houses" desc="Completion of a major community infrastructure project providing safe gathering and education spaces." />
            </div>
          </div>
        </section>

        {/* SECTION 6: GLOBAL IMPACT */}
        <section className="py-32 md:py-48 px-6 md:px-24 max-w-[1600px] mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center">
             <div>
               <h3 className="font-serif text-4xl md:text-6xl font-light mb-8">Global Context.</h3>
               <p className="text-base md:text-lg font-light leading-relaxed text-ink/60 mb-12">
                 From the urban dense centers of North America to metropolitan visions globally, our projects address the specific cultural and social fabrics of their locations.
               </p>
               <div className="grid grid-cols-2 gap-8 md:gap-12 border-t border-ink/10 pt-12">
                 <div>
                   <p className="text-3xl md:text-4xl font-serif">150+</p>
                   <p className="text-[10px] uppercase font-bold tracking-widest text-ink/40 mt-2">Projects Completed</p>
                 </div>
                 <div>
                   <p className="text-3xl md:text-4xl font-serif">12</p>
                   <p className="text-[10px] uppercase font-bold tracking-widest text-ink/40 mt-2">International Awards</p>
                 </div>
               </div>
             </div>
             <div className="aspect-square bg-ink/5 rounded-full overflow-hidden flex items-center justify-center p-12 md:p-24 group">
                <motion.img 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                  src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1200" 
                  className="w-full h-full object-cover filter grayscale opacity-30 group-hover:scale-110 group-hover:opacity-100 transition-all duration-1000"
                />
             </div>
           </div>
        </section>

        {/* SECTION 7: DETAILED EXPERTISE */}
        <section className="py-32 md:py-48 px-6 md:px-24 bg-ink text-paper rounded-b-[4rem]">
          <div className="max-w-[1600px] mx-auto">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-semibold text-stone/40 mb-16 md:mb-24">Detailed Expertise</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              <ExpertiseItem 
                title="Urban Masterplanning" 
                detail="Metropolitan scale studies that rethink how humans move through corridors of commerce and social life." 
              />
              <ExpertiseItem 
                title="Residential Architecture" 
                detail="Custom homes that integrate local materials and simple technology to create a seamless link with nature." 
              />
              <ExpertiseItem 
                title="Community Projects" 
                detail="Social infrastructure including community centers, gyms, and urban farming initiatives like greenhouses." 
              />
              <ExpertiseItem 
                title="Theoretical Research" 
                detail="Semiotical and cinematic studies that provide a transdisciplinary backbone to every structural decision." 
              />
            </div>
          </div>
        </section>

        {/* SECTION 8: FAQ */}
        <section className="py-48 md:py-64 px-6 md:px-24 bg-paper max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24">
            <div className="md:col-span-4">
              <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-none mb-8 md:mb-12">Shared<br/><span className="italic">Inquiry.</span></h2>
              <p className="text-[10px] font-light text-ink/50 tracking-wide uppercase">Common Questions Regarding Our Practice and Methodology.</p>
            </div>
            <div className="md:col-span-8 flex flex-col gap-6 md:gap-8">
              <FaqItem 
                q="What is the timeframe for a typical urban masterplan?" 
                a="Large-scale urban projects typically span 18 to 36 months for the planning and theoretical mapping phase, depending on metropolitan complexity." 
              />
              <FaqItem 
                q="Do you accept smaller residential commissions?" 
                a="We selectively accept custom residential projects where there is a shared vision for exploring local materials and innovative structural narratives." 
              />
              <FaqItem 
                q="How do you integrate theory into physical structures?" 
                a="Our methodology uses semiotics to map 'spatial signs' before construction begins, ensuring the finished building communicates with its surroundings intentionally." 
              />
              <FaqItem 
                q="Where is the firm officially located?" 
                a="Our primary architectural and urban design studio is located in the heart of New York City." 
              />
            </div>
          </div>
        </section>

        {/* SECTION 9: CTA SECTION */}
        <section className="py-32 md:py-48 px-6 md:px-24 bg-stone text-ink overflow-hidden relative">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="w-full h-full border-[100px] border-ink rounded-full scale-150" />
          </div>
          <div className="max-w-[1600px] mx-auto relative z-10 flex flex-col items-center text-center">
            <h2 className="font-serif text-5xl md:text-8xl lg:text-9xl font-light tracking-tighter uppercase mb-8 md:mb-12">Begin The Dialogue</h2>
            <p className="text-lg md:text-2xl font-light max-w-xl text-ink/70 mb-12 md:mb-16 italic">
              We are currently accepting inquiries for late 2026 urban and architectural commissions.
            </p>
            <Link to="/contact" className="px-10 py-6 md:px-16 md:py-8 bg-ink text-paper rounded-full text-[10px] font-bold uppercase tracking-[0.4em] hover:scale-105 hover:bg-stone-900 transition-all flex items-center gap-4">
              Connect With The Office <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function ProjectFullWidth({ projectId, title, category, desc, image }: { projectId: string, title: string, category: string, desc: string, image: string }) {
  return (
    <Link to={`/project/${projectId}`} className="group cursor-pointer block">
      <div className="aspect-[21/9] w-full overflow-hidden bg-ink/5 rounded-2xl relative">
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          src={image} 
          alt={title} 
          className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent p-12 flex flex-col justify-end text-paper transition-opacity duration-700">
           <div className="flex justify-between items-end border-b border-paper/20 pb-8">
             <div>
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] opacity-60 block mb-2">{category}</span>
                <h4 className="font-serif text-4xl md:text-6xl font-light italic">{title}</h4>
             </div>
             <ArrowRight size={32} className="group-hover:translate-x-4 transition-transform duration-500" />
           </div>
        </div>
      </div>
      <p className="mt-8 text-sm font-light leading-relaxed max-w-xl text-ink/60 italic">{desc}</p>
    </Link>
  );
}

function TimelineItem({ year, title, desc }: { year: string, title: string, desc: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-baseline group">
       <div className="md:col-span-2">
         <span className="font-serif text-5xl italic text-ink/20 group-hover:text-ink transition-colors duration-500">{year}</span>
       </div>
       <div className="md:col-span-10 border-t border-ink/5 pt-4 flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="flex-1">
             <h4 className="font-serif text-3xl font-light uppercase tracking-widest mb-4">{title}</h4>
             <p className="text-sm font-light text-ink/60 leading-relaxed max-w-2xl">{desc}</p>
          </div>
          {title === "Breukelen Houses" && (
            <Link to="/project/breukelen-houses" className="text-[10px] uppercase font-bold tracking-widest border border-ink/20 px-4 py-2 hover:bg-ink hover:text-paper transition-all">
              View Case Study
            </Link>
          )}
       </div>
    </div>
  );
}

function ExpertiseItem({ title, detail }: { title: string, detail: string }) {
  return (
    <div className="p-8 border border-stone/10 rounded-2xl flex flex-col gap-6 hover:bg-stone/5 transition-colors">
       <h4 className="font-serif text-xl font-light italic text-stone">{title}</h4>
       <p className="text-xs font-light leading-relaxed text-stone/40">{detail}</p>
    </div>
  );
}

function FaqItem({ q, a }: { q: string, a: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-ink/10 pb-8 cursor-pointer group" onClick={() => setIsOpen(!isOpen)}>
       <div className="flex justify-between items-center py-4">
         <h4 className="font-serif text-2xl font-light group-hover:italic transition-all">{q}</h4>
         {isOpen ? <Minus size={18} className="text-ink/40" /> : <Plus size={18} className="text-ink/40" />}
       </div>
       <AnimatePresence>
         {isOpen && (
           <motion.div 
             initial={{ height: 0, opacity: 0 }}
             animate={{ height: "auto", opacity: 1 }}
             exit={{ height: 0, opacity: 0 }}
             className="overflow-hidden"
           >
             <p className="text-sm font-light leading-[1.8] text-ink/60 max-w-xl pb-4">
               {a}
             </p>
           </motion.div>
         )}
       </AnimatePresence>
    </div>
  );
}
