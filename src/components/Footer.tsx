import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="py-24 px-6 md:px-24 bg-paper border-t border-ink/5">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-24 mb-24">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="font-serif text-3xl md:text-4xl italic tracking-tighter uppercase mb-6 block">
            Agrest &<br/>Gandelsonas
          </Link>
          <p className="text-[10px] uppercase font-bold tracking-[0.4em] opacity-30 max-w-sm leading-relaxed mb-8">
            A transatlantic architectural partnership founded on the transcription of metropolitan form into narrative structure.
          </p>
          <div className="flex gap-4">
            <SocialLink href="#" label="IG" />
            <SocialLink href="#" label="LI" />
            <SocialLink href="#" label="TW" />
          </div>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/30 mb-8">Navigation</h4>
          <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
            <li><Link to="/about" className="hover:text-stone transition-colors">About the practice</Link></li>
            <li><Link to="/theory" className="hover:text-stone transition-colors">Theoretical Research</Link></li>
            <li><Link to="/buildings" className="hover:text-stone transition-colors">Project Portfolio</Link></li>
            <li><Link to="/urban" className="hover:text-stone transition-colors">Vision Planning</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/30 mb-8">Office</h4>
          <ul className="space-y-4 text-xs tracking-widest font-medium opacity-60">
            <li>New York, NY</li>
            <li>office@ag-architects.com</li>
            <li>+1 (212) 555-0198</li>
            <li><Link to="/contact" className="text-ink font-bold hover:underline">Connect with us</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto pt-12 border-t border-ink/5 flex justify-between items-center text-[9px] uppercase font-bold tracking-[0.3em] text-ink/20">
        <div>© 2026 AGREEST & GANDELSONAS ARCHITECTS. ALL RIGHTS RESERVED.</div>
        <div className="flex gap-8">
          <span className="cursor-pointer hover:text-ink transition-colors">Privacy Policy</span>
          <span className="cursor-pointer hover:text-ink transition-colors">Design Standards</span>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="w-8 h-8 rounded-full border border-ink/10 flex items-center justify-center text-[9px] font-bold uppercase hover:bg-ink hover:text-paper transition-all">
      {label}
    </a>
  );
}
