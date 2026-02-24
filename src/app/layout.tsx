import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// Importe o Footer
import { Footer } from "@/src/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Título e descrição profissionais
export const metadata: Metadata = {
  title: "Portfólio | Desenvolvedor & Diretor de Projetos",
  description: "Portfólio técnico focado em desenvolvimento .NET, C# e Web Moderno.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        {/* O conteúdo principal cresce para empurrar o footer para baixo */}
        <div className="flex-grow">
          {children}
        </div>
        
        {/* Footer inserido no layout global */}
        <Footer />
      </body>
    </html>
  );
}