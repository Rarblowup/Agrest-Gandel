import { motion } from 'motion/react';
import { Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[100svh] bg-paper text-ink pt-32 px-6 md:px-24 flex flex-col justify-center relative overflow-hidden"
    >
      {/* Decorative large letter background */}
      <div className="absolute -right-24 top-1/2 -translate-y-1/2 text-[40vw] font-serif font-bold text-stone/20 pointer-events-none select-none italic leading-none">
        &
      </div>

      <div className="max-w-[1800px] w-full mx-auto relative z-10 flex-1 flex flex-col justify-center py-24">
        <div className="flex flex-col md:flex-row justify-between items-start gap-24">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1"
          >
            <h1 className="text-[11px] uppercase tracking-[0.3em] font-semibold text-ink/40 mb-16">Contact</h1>
            <h2 className="font-serif text-[10vw] md:text-[7vw] font-light leading-[0.85] uppercase">
              Connect<br/><span className="italic block pl-12 md:pl-20 text-stone/80">With Us</span>
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex-1 flex flex-col gap-12 text-sm font-light tracking-widest uppercase md:pt-48"
          >
            <div className="flex flex-col gap-8 border-l border-ink/20 pl-8 md:pl-16">
              <a href="mailto:office@ag-architects.com" className="flex items-center gap-6 hover:text-stone hover:translate-x-2 transition-all duration-500 group">
                <Mail size={18} className="text-ink/30 group-hover:text-stone transition-colors" /> office@ag-architects.com
              </a>
              <a href="mailto:agrest@ag-architects.com" className="flex items-center gap-6 hover:text-stone hover:translate-x-2 transition-all duration-500 group">
                <Mail size={18} className="text-ink/30 group-hover:text-stone transition-colors" /> agrest@ag-architects.com
              </a>
              <div className="flex items-center gap-6 mt-8 text-ink/50 group">
                <MapPin size={18} className="text-ink/30" /> New York, NY
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
