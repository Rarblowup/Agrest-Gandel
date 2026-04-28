import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();

  const links = [
    { name: 'About', path: '/about' },
    { name: 'Theory', path: '/theory' },
    { name: 'Buildings', path: '/buildings' },
    { name: 'Urban Design', path: '/urban' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-start justify-between px-6 py-6 mix-blend-difference text-white pointer-events-none"
    >
      <Link to="/" className="pointer-events-auto">
        <div className="font-serif text-xl md:text-2xl tracking-widest uppercase flex flex-col group">
          <span>Agrest <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 absolute ml-2 italic text-sm">&</span></span>
          <span className="italic font-light ml-4">Gandelsonas</span>
        </div>
      </Link>
      
      <div className="flex gap-8 text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-medium pointer-events-auto mt-2">
        {links.map((link) => (
          <Link 
            key={link.path} 
            to={link.path}
            className={`hover:opacity-60 transition-opacity relative ${location.pathname === link.path ? 'opacity-100' : 'opacity-40'}`}
          >
            {link.name}
            {location.pathname === link.path && (
              <motion.div 
                layoutId="nav-indicator"
                className="absolute -bottom-2 left-0 right-0 h-[1px] bg-white"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </Link>
        ))}
      </div>
    </motion.nav>
  );
}
