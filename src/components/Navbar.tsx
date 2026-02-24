import Link from 'next/link';
import { LogoHiago } from './LogoHiago';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md z-50">
      <div className="max-w-6xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        
        <Link 
          href="/" 
          className="hover:opacity-90 transition-opacity relative group"
          aria-label="Voltar para a página inicial"
        >
          <LogoHiago className="w-14 h-14 drop-shadow-[0_0_10px_rgba(59,130,246,0.3)] group-hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300" />
        </Link>
        
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
            <Link href="/" className="hover:text-zinc-50 transition-colors">Início</Link>
          <Link href="#experiencia" className="hover:text-zinc-50 transition-colors">Experiência</Link>
          <Link href="#projetos" className="hover:text-zinc-50 transition-colors">Projetos</Link>
          <a 
            href="/curriculo.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-500 hover:text-blue-400 transition-colors font-semibold"
          >
            Currículo
          </a>
        </div>

      </div>
    </nav>
  );
}