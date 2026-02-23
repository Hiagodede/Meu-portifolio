import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        <span className="font-bold tracking-tighter text-xl">PORTFOLIO</span>
        
        <div className="flex gap-8 text-sm font-medium text-zinc-400">
          <Link href="/" className="hover:text-zinc-50 transition-colors">Início</Link>
          <Link href="#projetos" className="hover:text-zinc-50 transition-colors">Projetos</Link>
          <Link href="/sobre" className="hover:text-zinc-50 transition-colors">Sobre</Link>
          <a 
            href="/curriculo.pdf" 
            target="_blank" 
            className="text-blue-500 hover:text-blue-400 transition-colors"
          >
            Currículo [PDF]
          </a>
        </div>
      </div>
    </nav>
  );
}