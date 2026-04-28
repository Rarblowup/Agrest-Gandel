import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { projects } from '../data/projects';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function ProjectDetail() {
  const { projectId } = useParams();
  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-ink bg-paper">
        <div className="text-center">
          <h1 className="font-serif text-4xl mb-6">Project not found.</h1>
          <Link to="/buildings" className="text-xs uppercase tracking-widest font-bold hover:opacity-50 transition-opacity underline">Return to Buildings</Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-paper text-ink selection:bg-ink selection:text-paper"
    >
      {/* HERO SECTION */}
      <section className="h-[70vh] w-full relative overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          src={project.mainImage} 
          className="w-full h-full object-cover filter grayscale brightness-75 transition-all duration-1000"
          alt={project.title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-transparent to-transparent" />
        <div className="absolute bottom-12 left-6 md:left-24">
          <Link to="/buildings" className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] font-bold mb-8 hover:opacity-50 transition-opacity">
            <ArrowLeft size={14} /> Back to Works
          </Link>
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40 mb-4">{project.category} / {project.year}</p>
          <h1 className="font-serif text-5xl md:text-8xl font-light uppercase tracking-tighter leading-none italic">
            {project.title}
          </h1>
        </div>
      </section>

      {/* CONTENT GRID */}
      <section className="py-24 px-6 md:px-24">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-32">
          {/* Left Column: Description & Goals */}
          <div className="md:col-span-7 space-y-16">
            <div>
              <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/30 mb-8">Overview</h2>
              <p className="font-serif text-2xl md:text-4xl font-light leading-[1.4] text-balance mb-8">
                {project.description}
              </p>
              <div className="text-sm leading-[2.2] tracking-wide text-ink/70 max-w-2xl">
                <p>{project.execution}</p>
              </div>
            </div>

            <div className="border-t border-ink/5 pt-16">
              <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/30 mb-8">Conceptual Goals</h2>
              <div className="space-y-6">
                {project.goals.map((goal, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="mt-1 w-1.5 h-1.5 bg-stone rounded-full shrink-0" />
                    <p className="text-sm font-light text-ink/60 leading-relaxed italic">{goal}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Meta Info & Services */}
          <div className="md:col-span-5 border-l border-ink/5 pl-8 md:pl-24">
            <div className="mb-16">
              <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/30 mb-8">Location</h2>
              <p className="font-serif text-2xl italic">{project.location}</p>
            </div>

            <div>
              <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/30 mb-8">Services Rendered</h2>
              <div className="space-y-4">
                {project.services.map((service, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-ink/5 pb-2 group">
                    <span className="text-xs uppercase tracking-widest font-medium opacity-50 group-hover:opacity-100 transition-opacity">{service}</span>
                    <CheckCircle size={12} className="opacity-0 group-hover:opacity-30 transition-opacity" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      {project.gallery.length > 0 && (
        <section className="py-24 px-6 md:px-24 bg-stone/5">
          <div className="max-w-[1600px] mx-auto">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/30 mb-16">Image Selection</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {project.gallery.map((img, i) => (
                <div key={i} className="group overflow-hidden rounded-lg bg-ink/5">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    src={img.url} 
                    className="w-full aspect-[4/3] object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700" 
                    alt={img.caption}
                  />
                  <p className="p-4 text-[10px] uppercase tracking-[0.2em] font-bold opacity-30 group-hover:opacity-100 transition-opacity">{img.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FOOTER CTA */}
      <section className="py-48 px-6 md:px-24 flex flex-col items-center justify-center text-center">
         <h2 className="font-serif text-4xl md:text-6xl font-light mb-12">Interested in a shared inquiry?</h2>
         <Link to="/contact" className="px-12 py-6 bg-ink text-paper rounded-full text-[10px] uppercase tracking-[0.4em] font-bold hover:scale-105 transition-all">
           Connect with the office
         </Link>
      </section>
    </motion.div>
  );
}
