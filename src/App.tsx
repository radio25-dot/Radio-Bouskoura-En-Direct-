import { useState } from 'react';
import { ArrowDown, Play, Radio } from 'lucide-react';
import { IfraneArticle } from './components/IfraneArticle';
import { RadioPlayer } from './components/RadioPlayer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { BOUSKOURA_STREAM_URL } from './data/stations';

export default function App() {
  const [playTrigger, setPlayTrigger] = useState(0);

  const handleStartLive = () => {
    setPlayTrigger((prev) => prev + 1);
    const playerSection = document.getElementById('direct');
    if (playerSection) {
      playerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToSection = (sectionId: string) => {
    const cleanId = sectionId.replace(/^#/, '');
    const target = document.getElementById(cleanId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#110E0D]/95 backdrop-blur-md border-b border-white/10 text-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#direct"
            className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] rounded"
          >
            Radio Bouskoura
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-300"
          >
            <a
              href="#direct"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Écoute directe
            </a>
            <a
              href="#article-ifrane"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Radio Ifrane
            </a>
            <a
              href="#radio-mars-aziz-mustaphi"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Radio Mars
            </a>
            <a
              href="#a-propos"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              À propos
            </a>
          </nav>

          {/* Zone 3: Single Primary Action CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleStartLive}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1DB954] hover:bg-[#22c95d] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Play className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
              <span>Écouter le direct</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero & Integrated Live Streaming Audio Player */}
        <section
          id="direct"
          className="bg-[#110E0D] text-white pt-10 pb-16 sm:pt-14 sm:pb-24"
          aria-labelledby="hero-heading"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial Introduction Column */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-mono tracking-widest uppercase text-[#EAB308]">
                Bouskoura · Casablanca-Settat · Streaming MP3 24h/24
              </p>

              <h1
                id="hero-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-white leading-[1.1] text-balance"
              >
                Radio Bouskoura en direct, musique et voix culturelles du Maroc
              </h1>

              <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-xl">
                Branchez-vous sur le flux audio en direct de Radio Bouskoura grâce à notre lecteur intégré. Retrouvez vos hits, la culture marocaine et découvrez notre grand dossier historique consacré à Radio Ifrane et à Radio Mars fondée par Aziz Mustaphi.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={handleStartLive}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#1DB954] hover:bg-[#22c95d] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_30px_rgba(29,185,84,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Radio className="w-4 h-4" aria-hidden="true" />
                  <span>Lancer le streaming direct</span>
                </button>

                <a
                  href="#article-ifrane"
                  className="inline-flex items-center gap-2 text-sm font-medium text-stone-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Lire l’article sur Radio Ifrane</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              {/* Clean unboxed technical & editorial metadata strip */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    Fréquence repère
                  </p>
                  <p className="mt-1 font-semibold text-white font-mono tabular-nums">
                    104.5 FM · Direct
                  </p>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    Programmation
                  </p>
                  <p className="mt-1 font-semibold text-white">
                    Hits, Culture &amp; Sport
                  </p>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    Dossier spécial
                  </p>
                  <p className="mt-1 font-semibold text-white">
                    Radio Ifrane &amp; Radio Mars
                  </p>
                </div>
              </div>
            </div>

            {/* Code-Built Radio Mars-Inspired Audio Player Column */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <RadioPlayer
                externalPlayTrigger={playTrigger}
                onSelectArticleSection={handleJumpToSection}
              />
            </div>
          </div>
        </section>

        {/* Long-form Editorial Article: Radio Ifrane & Radio Mars (Aziz Mustaphi) */}
        <IfraneArticle onListenLive={handleStartLive} />

        {/* Quiet Broadcast Information & SEO Reference Band */}
        <section
          id="a-propos"
          className="bg-[#F3EFE8] border-t border-stone-200 py-14"
          aria-labelledby="about-heading"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <h2
              id="about-heading"
              className="font-serif text-2xl font-semibold text-stone-900 mb-8"
            >
              À propos de la diffusion Radio Bouskoura
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-stone-300 text-sm text-stone-700 leading-relaxed">
              <div>
                <h3 className="font-semibold text-stone-900 mb-2">
                  Diffusion continue sans inscription
                </h3>
                <p>
                  Radio Bouskoura propose un accès gratuit et immédiat au streaming audio en ligne, optimisé pour ordinateur et mobile avec contrôle du volume, minuterie de veille et partage rapide.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-stone-900 mb-2">
                  Flux audio direct MP3
                </h3>
                <p>
                  Le lecteur est relié au flux officiel de la station afin d’assurer une écoute stable partout au Maroc et à l’international :
                </p>
                <p className="mt-2 font-mono text-xs text-stone-900 break-all">
                  {BOUSKOURA_STREAM_URL}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-stone-900 mb-2">
                  Mémoire radiophonique marocaine
                </h3>
                <p>
                  Notre rédaction documente l’histoire des stations emblématiques du Royaume, d’Ifrane à Bouskoura, en mettant en lumière des pionniers comme Aziz Mustaphi, fondateur de Radio Mars à Ifrane.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Semantic Footer */}
      <footer className="bg-[#110E0D] text-stone-400 border-t border-white/10 py-10">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs">
          <div>
            <p className="font-serif text-base font-semibold text-white">
              Radio Bouskoura
            </p>
            <p className="mt-1 text-stone-400">
              © 2026 Radio Bouskoura · Bouskoura, Maroc · Streaming audio en direct
            </p>
          </div>

          <nav aria-label="Navigation pied de page" className="flex flex-wrap items-center gap-6">
            <a href="#direct" className="hover:text-white transition-colors whitespace-nowrap">
              Lecteur en direct
            </a>
            <a href="#article-ifrane" className="hover:text-white transition-colors whitespace-nowrap">
              Histoire de Radio Ifrane
            </a>
            <a
              href="#radio-mars-aziz-mustaphi"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Radio Mars · Aziz Mustaphi
            </a>
          </nav>
        </div>
      </footer>

      {/* Floating WhatsApp Contact Button */}
      <WhatsAppFloatingButton />
    </div>
  );
}
