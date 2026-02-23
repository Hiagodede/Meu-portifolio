import Image from "next/image"; 
import { Navbar } from "@/src/components/Navbar"; 
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-zinc-950 text-zinc-50 p-8 md:p-24 pt-32">
        
        <section className="max-w-5xl mb-24 mt-8 flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Desenvolvedor de Software & <br/>
              <span className="text-blue-500">Diretor de Projetos</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 leading-relaxed">
              Estudante de Sistemas de Informação na **UFES**. Desenvolvo sistemas 
              críticos como o **AquaMap** e controle de reagentes, unindo rigor técnico em **.NET/C#** com gestão ágil de projetos na **Cinética Jr**.
            </p>
          </div>

          <div className="relative shrink-0">
            <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-20 -z-10"></div>
            <Image
              src="/perfil.jpg" 
              alt="Foto de perfil"
              width={280}
              height={280}
              quality={95}
              priority
              className="rounded-full border-4 border-zinc-900 shadow-2xl shadow-blue-500/10 object-cover w-48 h-48 md:w-72 md:h-72"
            />
          </div>
        </section>

        <section className="mb-24">
          <h2 className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-6">Stack Principal</h2>
          <div className="flex flex-wrap gap-4">
            {["C#", ".NET", "PostgreSQL", "Next.js", "TypeScript", "React Native"].map((tech) => (
              <span key={tech} className="px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/30 text-sm font-medium">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section id="experiencia" className="mb-24">
          <h2 className="text-2xl font-semibold mb-8 border-b border-zinc-800 pb-2">
            Experiência Profissional
          </h2>
          <div className="space-y-12">
            
            <div className="relative border-l border-zinc-800 pl-8 ml-4">
              <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[6.5px] top-1.5 ring-4 ring-zinc-950"></div>
              <h3 className="text-xl font-bold">Diretor de Projetos de TI</h3>
              <div className="text-blue-400 font-mono text-sm mb-4">Cinética Jr. (Empresa Júnior - UFES) • Atual</div>
              <ul className="list-none space-y-2 text-zinc-400 leading-relaxed">
                <li><span className="text-blue-500 mr-2 font-bold">▹</span>Gestão do Ciclo de Vida de Desenvolvimento de Software (SDLC) e liderança de squads multidisciplinares.</li>
                <li><span className="text-blue-500 mr-2 font-bold">▹</span>Responsável pelas decisões de arquitetura, seleção de stack tecnológica e garantia de Clean Code em projetos de clientes reais.</li>
                <li><span className="text-blue-500 mr-2 font-bold">▹</span>Engenharia de requisitos e validação de viabilidade técnica em negociações B2B.</li>
              </ul>
            </div>

            <div className="relative border-l border-zinc-800 pl-8 ml-4">
              <div className="absolute w-3 h-3 bg-zinc-700 rounded-full -left-[6.5px] top-1.5 ring-4 ring-zinc-950"></div>
              <h3 className="text-xl font-bold">Engenheiro de Software (Implementação Técnica)</h3>
              <div className="text-zinc-500 font-mono text-sm mb-4">SAAE Alegre • Fev 2026</div>
              <ul className="list-none space-y-2 text-zinc-400 leading-relaxed">
                <li><span className="text-blue-500 mr-2 font-bold">▹</span>Desenvolvimento de sistema crítico para integração fluida entre as camadas administrativas e as operações de campo da autarquia.</li>
                <li><span className="text-blue-500 mr-2 font-bold">▹</span>Modelagem de dados e implementação de arquitetura orientada a performance para lidar com dados do setor operacional.</li>
              </ul>
            </div>

          </div>
        </section>

        <section id="projetos">
          <h2 className="text-2xl font-semibold mb-8 border-b border-zinc-800 pb-2">
            Projetos Selecionados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div 
                key={project.title}
                className="group p-8 rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-all"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <span className="text-[10px] font-mono bg-blue-500/10 text-blue-400 px-2 py-1 rounded border border-blue-500/20">
                    {project.role}
                  </span>
                </div>
                <p className="text-zinc-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span key={tech} className="text-xs text-zinc-500">#{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}