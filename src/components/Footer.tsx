import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="text-sm text-zinc-500">
          © {new Date().getFullYear()} Desenvolvido com rigor técnico em Next.js e Tailwind.
        </div>
        
        <div className="flex items-center gap-6">
          <a href="https://github.com/SEU_USER" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-50 transition-colors" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com/in/SEU_USER" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-50 transition-colors" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="mailto:seu.email@exemplo.com" className="text-zinc-400 hover:text-zinc-50 transition-colors" aria-label="E-mail">
            <Mail size={20} />
          </a>
        </div>
        
      </div>
    </footer>
  );
}