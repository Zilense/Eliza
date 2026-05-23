'use client';

import { useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import SplitText from "@/components/SplitText";

export default function Home() {
  const [showChat, setShowChat] = useState(false);
  const [showNourrir, setShowNourrir] = useState(false);
  const [url, setUrl] = useState("");
  const [isIndexing, setIsIndexing] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([]); 
  const [isAsking, setIsAsking] = useState(false);
  const handleAsk = async () => {
  if (!question.trim() || isAsking) return;

  const userMsg = question;
  setQuestion(""); 
  setMessages(prev => [...prev, { role: 'user', content: userMsg }]); 
  setIsAsking(true);

  try {
    const response = await fetch("/api/python/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: userMsg }),
    });

    const data = await response.json();

    if (data.status === "success") {
      setMessages(prev => [...prev, { role: 'ai', content: data.reponse }]);
    } else {
      setMessages(prev => [...prev, { role: 'ai', content: "Désolée, une erreur est survenue." }]);
    }
  } catch (error) {
    setMessages(prev => [...prev, { role: 'ai', content: "Connexion impossible avec Eliza." }]);
  } finally {
    setIsAsking(false);
  }
};
   return (
    <MotionConfig transition={{ type: "spring", duration: 0.9, bounce: 0 }}>
      <main className="relative w-full overflow-x-hidden min-h-screen text-white">
        <div className="h-45 w-full bg-gradient-to-b from-black to-transparent"></div>
        <div className="absolute top-[12vh] md:top-[1vh] w-full overflow-hidden z-10 pointer-events-none select-none">  
          <div className="flex justify-center w-full py-8">
            <img 
              src="/logo.png" 
              alt="Logo Eliza" 
              className="w-50 h-50 object-contain" 
            />
          </div>    
        </div>

        <section className="relative z-20 flex flex-col items-center justify-center min-h-[50dvh] text-center">          
          <div className="w-full max-w-screen-2xl mx-auto flex flex-col items-center">
            <div className="mb-2">
              <SplitText
                text="Transformez vos documents en"
                className="text-[5.5vw] sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white/80 tracking-tight"
                delay={40}
              />
            </div>
            <div className="w-full overflow-visible py-1">
              <SplitText
                text="Intelligence Conversationnelle"
                className="text-[clamp(32px,8.5vw,120px)] font-black text-white whitespace-nowrap tracking-tighter"
                delay={70}
              />
            </div>
            
            <motion.p 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 1.2 }}
              className="mt-6 md:mt-10 text-gray-400 max-w-[85%] md:max-w-xl mx-auto text-sm sm:text-base md:text-xl font-light leading-relaxed"
            >
              Créez un chatbot de votre entreprise en quelques clics. 
              Nourrissez-le avec vos <span className="text-white font-medium">PDF</span> et <span className="text-white font-medium">URL</span>.
            </motion.p>
          </div>
        </section>

        <section id="nourrir" className="w-full py-24 px-6 relative z-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                Nourrissez votre IA <br/>
                <span className="text-purple-500">sans limites.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div whileHover={{ y: -8 }} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="text-purple-400 text-sm font-bold mb-4 uppercase tracking-widest">01. URL</div>
                <h3 className="text-xl font-bold mb-3">Indexation de Site</h3>
                <p className="text-gray-400 text-sm">Insérez votre URL. Notre scraper intelligent indexe votre contenu.</p>
              </motion.div>

              <motion.div whileHover={{ y: -8 }} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="text-purple-400 text-sm font-bold mb-4 uppercase tracking-widest">02. Documents</div>
                <h3 className="text-xl font-bold mb-3">Analyse de PDF</h3>
                <p className="text-gray-400 text-sm">Déposez vos docs techniques. Nous extrayons lZa donnée brute.</p>
              </motion.div>

              <motion.div whileHover={{ y: -8 }} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="text-purple-400 text-sm font-bold mb-4 uppercase tracking-widest">03. Intelligence</div>
                <h3 className="text-xl font-bold mb-3">Base Vectorielle</h3>
                <p className="text-gray-400 text-sm">Vos données sont vectorisées pour une précision absolue.</p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="telechargement" className="w-full py-32 px-6 relative z-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-12 italic">
              PRÊT À <br/> <span className="text-purple-500">DÉPLOYER ?</span>
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                onClick={() => setShowNourrir(true)}
                className="px-10 py-5 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
              >
                Nourrir ElizaBot
              </button>
              <button 
                onClick={() => setShowChat(true)}
                className="px-10 py-5 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
              >
                ElizaBot
              </button>
              <a href="https://discord.com/oauth2/authorize?client_id=1494082023097241660&permissions=2048&integration_type=0&scope=bot">
                <button className="px-10 py-5 bg-purple-500 text-white font-bold rounded-full">
                  Déployer Eliza
                </button>
              </a>
            </div>
          </div>
        </section>

       {/* Fenetre Nourrir*/}
        <AnimatePresence>
          {showNourrir && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
              <motion.div 
                initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
                className="bg-zinc-900 border border-white/10 p-8 rounded-[2.5rem] max-w-lg w-full">
                <h3 className="text-2xl font-black mb-4">Nourrir Eliza</h3>
                <input 
                  type="text" 
                  placeholder="Collez l'URL ici (ex: https://monsite.com)" 
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl mb-6 text-white outline-none focus:border-purple-500 disabled:opacity-50"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  disabled={isIndexing} />
                <div className="flex gap-4">
                  <button 
                    onClick={() => {setShowNourrir(false);
                      setUrl("");}} 
                    className="flex-1 py-4 bg-white/10 rounded-full font-bold hover:bg-white/20 transition-colors"
                    disabled={isIndexing}>
                    Annuler
                  </button>
                  <button 
                    onClick={async () => {
                      if (!url) return;
                      setIsIndexing(true);
                      try {
                        const response = await fetch("/api/python/crawl", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ url: url }), 
                        });
                        const data = await response.json();
                        if (data.status === "success") {
                          alert(`Eliza a fini ! ${data.pages_scraped} pages indexées.`);
                          setShowNourrir(false);
                          setUrl("");
                        } else {
                          alert("Erreur: " + data.message);
                        }
                      } catch (error) {
                        alert("Impossible de contacter le serveur Eliza.");
                      } finally {
                        setIsIndexing(false);
                      }
                    }}
                    disabled={isIndexing || !url}
                    className="flex-1 py-4 bg-purple-600 rounded-full font-bold disabled:opacity-50 hover:bg-purple-500 transition-all flex items-center justify-center gap-2">Indexer
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
         {/* Fenetre Chatbot */}
<AnimatePresence>
  {showChat && (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
        className="bg-zinc-900 border border-white/10 rounded-[2.5rem] max-w-2xl w-full h-[70vh] flex flex-col overflow-hidden"
      >
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
          <img src="/eliza.ia.png" alt="Logo Eliza" className="w-50 h-10 object-contain mt-4" />
          <button onClick={() => setShowChat(false)} className="text-gray-400 hover:text-white">Fermer</button>
        </div>

        {/* Zone des messages (Défilement automatique recommandé) */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none max-w-[80%] text-gray-300 border border-white/5">
            Bonjour. Je suis Eliza. Posez-moi une question sur vos sources indexées.
          </div>

          {messages.map((msg, index) => (
            <div 
              key={index} 
              className={`p-4 rounded-2xl max-w-[80%] ${
                msg.role === 'user' 
                ? 'ml-auto bg-purple-600 text-white rounded-tr-none' 
                : 'bg-white/5 text-gray-300 rounded-tl-none border border-white/5'
              }`}
            >
              {msg.content}
            </div>
          ))}

          {isAsking && (
            <div className="text-purple-400 text-sm animate-pulse ml-2">
              Eliza analyse vos documents...
            </div>
          )}
        </div>

        {/* Zone d'input */}
        <div className="p-6 bg-black/50 border-t border-white/10 flex gap-2">
          <input 
            type="text" 
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()} // Envoi avec Entrée
            placeholder="Posez votre question" 
            className="flex-1 p-4 bg-white/5 border border-white/10 rounded-full outline-none focus:border-purple-500 text-white"
            disabled={isAsking}
          />
          <button 
            onClick={handleAsk}
            disabled={isAsking || !question.trim()}
            className="px-6 bg-purple-600 rounded-full font-bold hover:bg-purple-500 transition-colors disabled:opacity-50"
          >
            {isAsking ? (
               <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <img src="/fleche-droite.png" alt="Envoyer" width={20} height={20} className="object-contain invert"/>
            )}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
</AnimatePresence>
      </main>
    </MotionConfig>
  );
}