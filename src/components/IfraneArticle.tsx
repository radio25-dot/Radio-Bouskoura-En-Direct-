import { ArrowUpRight } from 'lucide-react';

interface IfraneArticleProps {
  onListenLive: () => void;
}

const CHAPTERS = [
  { id: 'origines-radio-ifrane', index: '01', title: 'Origines au cœur du Moyen Atlas' },
  { id: 'rayonnement-culturel-ifrane', index: '02', title: 'Rayonnement culturel et identité' },
  { id: 'radio-mars-aziz-mustaphi', index: '03', title: 'Radio Mars et Aziz Mustaphi' },
  { id: 'heritage-numerique-bouskoura', index: '04', title: 'De Ifrane à Radio Bouskoura' },
];

export function IfraneArticle({ onListenLive }: IfraneArticleProps) {
  return (
    <section
      id="article-ifrane"
      className="bg-[#FBF9F5] text-[#1C1917] border-t border-stone-200 py-16 sm:py-24"
      aria-labelledby="ifrane-article-heading"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Editorial Masthead */}
        <header className="max-w-4xl pb-10 border-b border-stone-300">
          <p className="text-xs tracking-widest uppercase text-stone-500 font-medium">
            Dossier Patrimoine Radiophonique
            <span className="mx-2 text-stone-300" aria-hidden="true">
              ·
            </span>
            Histoire &amp; Culture
            <span className="mx-2 text-stone-300" aria-hidden="true">
              ·
            </span>
            Lecture 6 min
          </p>

          <h2
            id="ifrane-article-heading"
            className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-stone-900 leading-[1.16] text-balance"
          >
            Radio Ifrane : histoire, portée culturelle et l’élan de Radio Mars fondée à Ifrane par Aziz Mustaphi
          </h2>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-600">
            <span>Par la rédaction de Radio Bouskoura</span>
            <span className="text-stone-300" aria-hidden="true">
              ·
            </span>
            <time dateTime="2026-12-14">14 décembre 2026</time>
            <span className="text-stone-300" aria-hidden="true">
              ·
            </span>
            <span>Ifrane &amp; Bouskoura, Maroc</span>
          </div>
        </header>

        {/* Two-Column Asymmetric Editorial Layout (Main Prose + Sticky Reference Margin) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_310px] gap-12 lg:gap-16 items-start">
          {/* Main Article Column */}
          <article className="max-w-2xl space-y-12 text-[16px] sm:text-[17px] leading-[1.78] text-stone-800">
            {/* Chapter 1 */}
            <section id="origines-radio-ifrane" className="scroll-mt-24">
              <p className="text-xs font-mono tracking-widest uppercase text-stone-500 mb-2">
                01. Genèse territoriale
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mb-5 text-balance">
                Aux origines de Radio Ifrane : une voix perchée à 1 665 mètres
              </h3>
              <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-stone-900">
                Nichée au cœur des forêts de cèdres du Moyen Atlas, la ville d’Ifrane occupe une place à part dans la géographie affective et médiatique du Maroc. Dès le développement des relais hertziens en altitude au XXe siècle, le plateau d’Ifrane a offert un point d’appui acoustique naturel entre Fès, Meknès et les vallées montagneuses environnantes. C’est dans ce paysage singulier que s’est forgée l’identité de Radio Ifrane, pensée comme un trait d’union entre les habitants de la région, les voyageurs hivernaux et les communautés rurales des plateaux atlasiques.
              </p>
              <p className="mt-5">
                Loin des grands boulevards côtiers de Casablanca ou de Rabat, la diffusion radiophonique à Ifrane a répondu très tôt à une nécessité pratique autant qu’à un idéal de proximité : informer sur les routes enneigées du col du Zad, relayer la vie agricole et pastorale, et faire vivre une parole locale chaleureuse lorsque les hivers isolaient les villages. Avec l’essor de la bande FM et la libéralisation progressive du paysage audiovisuel marocain, la ville est devenue bien plus qu’une station climatique : un véritable laboratoire d’expression sonore.
              </p>
            </section>

            {/* Chapter 2 */}
            <section id="rayonnement-culturel-ifrane" className="scroll-mt-24 pt-8 border-t border-stone-200">
              <p className="text-xs font-mono tracking-widest uppercase text-stone-500 mb-2">
                02. Portée culturelle
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mb-5 text-balance">
                Patrimoine amazigh, vie étudiante et conscience écologique
              </h3>
              <p>
                Sur le plan culturel, Radio Ifrane incarne un carrefour unique où dialoguent plusieurs visages du Maroc contemporain. Les émissions consacrées au patrimoine musical du Moyen Atlas y accordent une place essentielle aux rythmes de l’<em>ahidus</em>, à la poésie orale amazighe et aux répertoires populaires qui rythment les saisons entre Azrou, Khénifra et Sefrou. Cette transmission sonore a contribué à préserver des mémoires musicales locales tout en les ouvrant à un public national.
              </p>
              <p className="mt-5">
                L’implantation universitaire d’Ifrane, portée notamment par une jeunesse étudiante venue de tout le Royaume et de l’international, a également insufflé à la culture radio locale une énergie cosmopolite. Débats citoyens, chroniques littéraires en français et en arabe, sensibilisation à la protection du Parc national d’Ifrane et des cédraies centenaires : les ondes locales ont accompagné l’émergence d’une culture médiatique attentive à l’environnement, à l’éducation et au dialogue interculturel.
              </p>

              {/* Editorial Pull Quote — hairline top & bottom, zero thick left bar */}
              <figure className="my-9 py-7 border-y border-stone-300">
                <blockquote className="font-serif italic text-xl sm:text-2xl text-stone-900 leading-relaxed">
                  « Dans le Moyen Atlas, la radio n’a jamais été un simple bruit de fond : elle a relié les montagnes aux villes, mêlant la mémoire amazighe, la curiosité étudiante et l’élan sportif marocain. »
                </blockquote>
                <figcaption className="mt-3 text-xs font-serif italic text-stone-500">
                  Fig. 1 — Synthèse éditoriale sur la vocation culturelle des radios d’Ifrane.
                </figcaption>
              </figure>
            </section>

            {/* Chapter 3 — Radio Mars & Aziz Mustaphi */}
            <section id="radio-mars-aziz-mustaphi" className="scroll-mt-24 pt-8 border-t border-stone-200">
              <p className="text-xs font-mono tracking-widest uppercase text-stone-500 mb-2">
                03. Révolution des ondes
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mb-5 text-balance">
                Radio Mars à Ifrane : l’impulsion fondatrice d’Aziz Mustaphi
              </h3>
              <p>
                Impossible d’évoquer le rayonnement radiophonique d’Ifrane sans saluer le rôle majeur de <strong>Radio Mars</strong>, une radio marocaine basée à Ifrane et fondée par <strong>Aziz Mustaphi</strong>. En choisissant d’ancrer ce projet ambitieux dans le dynamisme d’Ifrane tout en visant une résonance à l’échelle du Maroc entier, Aziz Mustaphi a imaginé une station affranchie des formats figés, capable de réunir deux passions populaires universelles : le sport et la musique.
              </p>
              <p className="mt-5">
                Sous l’impulsion d’Aziz Mustaphi, Radio Mars a su transformer l’écoute radiophonique en une expérience communautaire immédiate, vivante et interactive. L’alliance d’un ton direct, d’une programmation musicale rythmée et d’une couverture passionnée de l’actualité sportive a profondément renouvelé l’esthétique des lecteurs radio marocains. Son identité visuelle percutante — fréquences apparentes, badge « En direct », énergie populaire et convivialité — reste aujourd’hui une référence incontournable pour les amateurs de radio au Maroc.
              </p>
              <p className="mt-5">
                Cette histoire illustre une vérité essentielle du paysage audiovisuel marocain : une initiative née à Ifrane peut rayonner bien au-delà de ses montagnes et inspirer toute une génération de créateurs, d’animateurs et de développeurs de webradios à travers le pays.
              </p>
            </section>

            {/* Chapter 4 — Connection to Radio Bouskoura */}
            <section id="heritage-numerique-bouskoura" className="scroll-mt-24 pt-8 border-t border-stone-200">
              <p className="text-xs font-mono tracking-widest uppercase text-stone-500 mb-2">
                04. Transition numérique
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mb-5 text-balance">
                De Ifrane à Radio Bouskoura : l’ère du streaming audio direct
              </h3>
              <p>
                Aujourd’hui, l’esprit pionnier qui animait les studios d’Ifrane trouve un prolongement naturel dans le streaming numérique. Avec <strong>Radio Bouskoura</strong>, la diffusion en direct s’affranchit des limites géographiques de la bande FM grâce au flux audio MP3 haute disponibilité. Que vous soyez à Bouskoura, à Casablanca, à Ifrane ou au sein de la diaspora marocaine à l’étranger, l’écoute redevient instantanée depuis n’importe quel navigateur.
              </p>
              <p className="mt-5">
                En réunissant un lecteur audio moderne inspiré de la clarté ergonomique des grandes radios marocaines et un espace éditorial dédié à la mémoire de Radio Ifrane et de Radio Mars, Radio Bouskoura perpétue une même conviction : la radio demeure le média le plus chaleureux pour partager la musique, la culture et l’actualité vivante du Maroc.
              </p>

              <div className="mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-stone-600">
                  Envie de retrouver cette ambiance sonore dès maintenant ?
                </p>
                <button
                  type="button"
                  onClick={onListenLive}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-stone-900 hover:bg-[#1DB954] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Écouter Radio Bouskoura</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          </article>

          {/* Right Sticky Editorial Margin & Reference Sheet */}
          <aside className="lg:sticky lg:top-8 space-y-10">
            {/* Chapter Navigation */}
            <nav
              aria-label="Sommaire de l'article"
              className="pb-8 border-b border-stone-200"
            >
              <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-4">
                Sommaire du dossier
              </h3>
              <ol className="space-y-3">
                {CHAPTERS.map((chap) => (
                  <li key={chap.id}>
                    <a
                      href={`#${chap.id}`}
                      className="group flex items-baseline gap-3 text-sm text-stone-700 hover:text-stone-900 transition-colors"
                    >
                      <span className="font-mono text-xs text-stone-400 group-hover:text-[#1DB954] tabular-nums">
                        {chap.index}
                      </span>
                      <span className="group-hover:underline underline-offset-4">
                        {chap.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Encyclopedic Definition List (Accession Metadata Style) */}
            <div className="pb-8 border-b border-stone-200">
              <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-4">
                Repères historiques
              </h3>
              <dl className="divide-y divide-stone-200 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500">Station citée</dt>
                  <dd className="font-medium text-stone-900 text-right">Radio Ifrane &amp; Radio Mars</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500">Ville d’ancrage</dt>
                  <dd className="font-medium text-stone-900 text-right">Ifrane (Moyen Atlas)</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500">Fondateur Radio Mars</dt>
                  <dd className="font-medium text-stone-900 text-right">Aziz Mustaphi</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500">Axes éditoriaux</dt>
                  <dd className="font-medium text-stone-900 text-right">Sport · Musique · Culture</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500">Flux Bouskoura</dt>
                  <dd className="font-mono text-xs text-stone-800 text-right">stream.mp3 (Direct)</dd>
                </div>
              </dl>
            </div>

            {/* Unboxed SEO Topic Keywords (Zero-Pill Rule) */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-3">
                Thématiques &amp; Index
              </h3>
              <p className="text-xs leading-relaxed text-stone-600">
                Radio Bouskoura en direct
                <span className="mx-1.5 text-stone-300" aria-hidden="true">
                  ·
                </span>
                Radio Ifrane
                <span className="mx-1.5 text-stone-300" aria-hidden="true">
                  ·
                </span>
                Histoire radio Maroc
                <span className="mx-1.5 text-stone-300" aria-hidden="true">
                  ·
                </span>
                Radio Mars Ifrane
                <span className="mx-1.5 text-stone-300" aria-hidden="true">
                  ·
                </span>
                Aziz Mustaphi
                <span className="mx-1.5 text-stone-300" aria-hidden="true">
                  ·
                </span>
                Culture Moyen Atlas
                <span className="mx-1.5 text-stone-300" aria-hidden="true">
                  ·
                </span>
                Streaming audio MP3 Maroc
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
