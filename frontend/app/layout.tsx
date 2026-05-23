import type { Metadata } from "next";
import "./globals.css";
import Dither from "../components/DitherBackground";

export const metadata: Metadata = {
  title: "Eliza",
  description: "Nourrissez votre IA avec vos documents.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased text-white bg-[#020203] m-0 p-0 overflow-x-hidden">
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Dither
            key="dither-background"
            waveColor={[0.2, 0.1, 0.2]}
            colorNum={4}
            waveAmplitude={0.5}
            waveFrequency={5}
            waveSpeed={0.05}
            pixelSize={2}
            enableMouseInteraction={false}
            mouseRadius={0}
          />
        </div>
        <header className="fixed top-0 w-full z-50">
        </header>
        <main className="relative z-10 min-h-screen">
          {children}
        </main>
        
      </body>
    </html>
  );
}