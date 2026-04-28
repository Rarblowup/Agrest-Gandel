import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function Buildings() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[100svh] bg-ink text-paper pt-32 px-6 md:px-24 flex flex-col pb-24 relative overflow-hidden"
    >
      {/* Background Hover Images */}
      {projects.map((project, idx) => (
        <motion.div
          key={`bg-${idx}`}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ 
            opacity: hoveredIndex === idx ? 0.3 : 0,
            scale: hoveredIndex === idx ? 1 : 1.1
          }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <img src={project.mainImage} alt={project.title} className="w-full h-full object-cover filter grayscale mix-blend-overlay" />
        </motion.div>
      ))}

      <div className="absolute inset-0 bg-ink/70 z-0 pointer-events-none" />

      <div className="max-w-[1800px] w-full mx-auto relative z-10 flex-1 flex flex-col">
        <div className="border-t border-paper/20 pt-8 flex justify-between items-baseline mb-12">
          <h1 className="text-[11px] uppercase tracking-[0.3em] font-semibold text-paper/40">Buildings</h1>
          <h2 className="font-serif text-2xl font-light italic text-paper/60">Selected Works</h2>
        </div>

        <div className="flex flex-col flex-1 justify-center mt-12 md:mt-24">
          {projects.map((project, i) => (
            <Link 
              key={i}
              to={`/project/${project.id}`}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group flex flex-col md:flex-row justify-between items-start md:items-center border-b border-paper/10 py-8 md:py-16 cursor-pointer -mx-6 px-6 transition-colors hover:bg-paper/5"
            >
              <div className="flex items-center">
                <span className="text-[10px] font-mono mr-8 text-paper/40 group-hover:text-paper transition-colors opacity-0 md:opacity-100 hidden md:block">0{i+1}</span>
                <h3 className="font-serif text-3xl md:text-6xl font-light group-hover:italic group-hover:translate-x-4 transition-all duration-500 ease-out">{project.title}</h3>
              </div>
              <div className="flex flex-row md:flex-col items-start md:items-end gap-4 md:gap-2 mt-4 md:mt-0 text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-medium text-paper/40 group-hover:text-paper/80 transition-colors">
                <span>{project.category}</span>
                <span className="italic">{project.year}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Methodology Section */}
        <section className="mt-48 grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-paper/10 pt-24">
           <div className="md:col-span-4">
              <h2 className="text-[11px] uppercase tracking-[0.3em] font-semibold text-paper/30 mt-2">Methodology / Structure</h2>
           </div>
           <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="space-y-6">
                 <h4 className="font-serif text-3xl font-light italic">Semiotical Analysis.</h4>
                 <p className="text-sm font-light leading-loose text-paper/50 tracking-wide">
                   Every project begins with a mapping of signs. We analyze the neighborhood's existing cinematic qualities to determine how a new building can effectively "speak" to its context without repeating it.
                 </p>
              </div>
              <div className="space-y-6">
                 <h4 className="font-serif text-3xl font-light italic">Atmospheric Design.</h4>
                 <p className="text-sm font-light leading-loose text-paper/50 tracking-wide">
                    Materials are chosen for their temporal endurance and their play with light. We favor natural stone, local wood, and high-clarity glass to create structures that age with dignity.
                 </p>
              </div>
           </div>
        </section>
      </div>
    </motion.div>
  );
}
