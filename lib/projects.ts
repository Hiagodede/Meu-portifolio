export interface Project {
  title: string;
  description: string;
  techStack: string[];
  role: "Lead Developer" | "Project Director" | "Fullstack Dev";
  link?: string;
  github?: string;
  impact: string;
}

export const projects: Project[] = [
  {
    title: "AquaMap",
    description: "Sistema multiplataforma para monitoramento de qualidade hídrica em tempo real.",
    techStack: ["C#", ".NET MAUI", "PostgreSQL", "Google Maps API"],
    role: "Fullstack Dev",
    impact: "Digitalização do fluxo de coleta do SAAE Alegre-ES.",
  },
  {
    title: "Gestão de Reagentes Controlados",
    description: "Sistema de inventário rigoroso para substâncias supervisionadas por órgãos reguladores.",
    techStack: ["C#", ".NET", "PostgreSQL", "Entity Framework"],
    role: "Project Director",
    impact: "Garantia de compliance com órgãos federais e precisão de estoque zero erro.",
  }
];
