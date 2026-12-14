import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Heart,
  Link2,
  ListFilter,
  ListPlus,
  Loader2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Share2,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { BOUSKOURA_STREAM_URL, RadioStation, STATIONS } from '../data/stations';

interface RadioPlayerProps {
  externalPlayTrigger: number;
  onSelectArticleSection: (sectionId: string) => void;
}

type StreamStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export function RadioPlayer({
  externalPlayTrigger,
  onSelectArticleSection,
}: RadioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [stationIndex, setStationIndex] = useState(0);
  const [status, setStatus] = useState<StreamStatus>('idle');
  const [volume, setVolume] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('rb_volume');
      return saved ? Number(saved) : 0.85;
    } catch {
      return 0.85;
    }
  });
  const [isMuted, setIsMuted] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('rb_favorites');
      return saved ? (JSON.parse(saved) as string[]) : ['bouskoura'];
    } catch {
      return ['bouskoura'];
    }
  });
  const [showStationsDrawer, setShowStationsDrawer] = useState(false);
  const [showDetailsPanel, setShowDetailsPanel] = useState(false);
  const [showSleepMenu, setShowSleepMenu] = useState(false);
  const [sleepRemainingSec, setSleepRemainingSec] = useState<number | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);

  const currentStation: RadioStation = STATIONS[stationIndex];
  const isFavorite = favorites.includes(currentStation.id);
  const isPlaying = status === 'playing';
  const isLoading = status === 'loading';

  // Sync audio element volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
    try {
      localStorage.setItem('rb_volume', String(volume));
    } catch {
      // Ignore storage failures
    }
  }, [volume, isMuted]);

  // Persist favorites
  useEffect(() => {
    try {
      localStorage.setItem('rb_favorites', JSON.stringify(favorites));
    } catch {
      // Ignore storage failures
    }
  }, [favorites]);

  // Handle external play request from Hero CTA / Top Bar CTA
  useEffect(() => {
    if (externalPlayTrigger === 0) return;
    setStationIndex(0);
    void startStream();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalPlayTrigger]);

  // Track listening duration while playing
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  // Sleep timer countdown
  useEffect(() => {
    if (sleepRemainingSec === null) return;
    if (sleepRemainingSec <= 0) {
      pauseStream();
      setSleepRemainingSec(null);
      showFeedback('Minuterie terminée · Lecture mise en pause');
      return;
    }
    const timer = window.setTimeout(() => {
      setSleepRemainingSec((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [sleepRemainingSec]);

  const showFeedback = (msg: string) => {
    setFeedbackMessage(msg);
    window.setTimeout(() => {
      setFeedbackMessage((current) => (current === msg ? null : current));
    }, 2800);
  };

  const startStream = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (currentStation.id !== 'bouskoura') {
      setStationIndex(0);
    }

    try {
      setStatus('loading');
      if (!audio.src || audio.src !== BOUSKOURA_STREAM_URL) {
        audio.src = BOUSKOURA_STREAM_URL;
      }
      audio.load();
      await audio.play();
    } catch {
      setStatus('error');
    }
  };

  const pauseStream = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setStatus('paused');
  };

  const togglePlay = () => {
    if (currentStation.id !== 'bouskoura') {
      setStationIndex(0);
      window.setTimeout(() => {
        void startStream();
      }, 40);
      return;
    }

    if (isPlaying || isLoading) {
      pauseStream();
    } else {
      void startStream();
    }
  };

  const handleSelectStation = (idx: number) => {
    const target = STATIONS[idx];
    setStationIndex(idx);
    setShowStationsDrawer(false);
    if (target.streamUrl) {
      void startStream();
    } else {
      showFeedback(`${target.name} · Fiche historique disponible ci-dessous`);
    }
  };

  const handlePrevStation = () => {
    const nextIdx = (stationIndex - 1 + STATIONS.length) % STATIONS.length;
    setStationIndex(nextIdx);
    if (STATIONS[nextIdx].streamUrl && isPlaying) {
      void startStream();
    }
  };

  const handleNextStation = () => {
    const nextIdx = (stationIndex + 1) % STATIONS.length;
    setStationIndex(nextIdx);
    if (STATIONS[nextIdx].streamUrl && isPlaying) {
      void startStream();
    }
  };

  const toggleFavorite = () => {
    setFavorites((prev) =>
      prev.includes(currentStation.id)
        ? prev.filter((id) => id !== currentStation.id)
        : [...prev, currentStation.id]
    );
    showFeedback(
      isFavorite
        ? `${currentStation.name} retirée des favoris`
        : `${currentStation.name} ajoutée aux favoris`
    );
  };

  const handleCopyLink = async () => {
    const urlToCopy =
      currentStation.streamUrl ??
      (typeof window !== 'undefined' ? window.location.href : BOUSKOURA_STREAM_URL);
    try {
      await navigator.clipboard.writeText(urlToCopy);
      showFeedback('Lien du flux direct copié');
    } catch {
      showFeedback('Flux direct : https://mustaphi.ai.studio//stream.mp3');
    }
  };

  const handleShare = async () => {
    const shareText = `Écoutez Radio Bouskoura en direct : ${BOUSKOURA_STREAM_URL}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Radio Bouskoura – Streaming en direct',
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      showFeedback('Message de partage copié pour WhatsApp');
    } catch {
      showFeedback('Partage prêt : Radio Bouskoura en direct');
    }
  };

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const dialFrequencyNum = currentStation.frequency.replace(' FM', '');

  return (
    <div
      className="relative w-full max-w-[420px] mx-auto rounded-[32px] overflow-hidden text-white border border-white/10 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.75)] select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 24%, #4B382B 0%, #261D17 48%, #120E0C 100%)',
      }}
      role="region"
      aria-label="Lecteur audio en direct Radio Bouskoura"
    >
      {/* Hidden native HTML5 audio element connected to the real MP3 stream */}
      <audio
        ref={audioRef}
        src={BOUSKOURA_STREAM_URL}
        preload="none"
        onWaiting={() => setStatus('loading')}
        onPlaying={() => setStatus('playing')}
        onPause={() => {
          setStatus((prev) => (prev === 'error' ? 'error' : 'paused'));
        }}
        onError={() => setStatus('error')}
        onEnded={() => setStatus('paused')}
      />

      {/* Top Bar inside Player (faithful to reference layout) */}
      <div className="relative z-20 flex items-center justify-between px-5 pt-5 pb-3">
        {/* Stylized RADIOS.MA / BOUSKOURA code-built wordmark */}
        <div className="flex items-center shrink-0" aria-label="Radios du Maroc">
          <span className="inline-flex items-center px-2 py-0.5 rounded bg-black/50 border border-white/15 -skew-x-6 text-xs font-extrabold tracking-tight">
            <span className="text-white">RADIOS</span>
            <span className="text-[#1DB954] ml-0.5">.MA</span>
          </span>
        </div>

        {/* Center Station Selector Button */}
        <button
          type="button"
          onClick={() => {
            setShowStationsDrawer((prev) => !prev);
            setShowSleepMenu(false);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
          aria-expanded={showStationsDrawer}
        >
          <ListFilter className="w-3.5 h-3.5 text-white/80" aria-hidden="true" />
          <span>Toutes les radios</span>
        </button>

        {/* Right Expand / Collapse Details Chevron */}
        <button
          type="button"
          onClick={() => setShowDetailsPanel((prev) => !prev)}
          className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
          aria-label={
            showDetailsPanel
              ? 'Masquer les réglages audio'
              : 'Afficher les réglages audio'
          }
          aria-expanded={showDetailsPanel}
        >
          {showDetailsPanel ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* FM Tuner Backdrop + Center White Artwork Card */}
      <div className="relative pt-6 pb-4 px-5">
        {/* Background giant frequency digits + tick dial */}
        <div
          className="pointer-events-none absolute inset-x-0 top-1 flex flex-col items-center overflow-hidden"
          aria-hidden="true"
        >
          <div className="text-[84px] leading-none font-extrabold tracking-tighter text-white/[0.08] font-mono tabular-nums">
            {dialFrequencyNum}
          </div>

          {/* Horizontal Dial Ruler & Neighboring Stations */}
          <div className="w-full mt-5 flex items-end justify-between px-3 text-[10px] font-medium text-white/30">
            <div className="flex flex-col items-start gap-1">
              <span>{currentStation.neighbors[0]}</span>
              <span className="pl-4 text-white/40">{currentStation.neighbors[1]}</span>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span>{currentStation.neighbors[4]}</span>
              <span className="pr-3 text-white/40">{currentStation.neighbors[3]}</span>
            </div>
          </div>

          <div className="w-full mt-2 flex items-end justify-between px-2 opacity-25">
            {Array.from({ length: 37 }).map((_, idx) => (
              <span
                key={idx}
                className={`w-[1px] bg-white ${
                  idx % 6 === 0 ? 'h-4' : idx % 3 === 0 ? 'h-2.5' : 'h-1.5'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Center White Rounded-Square Artwork Card — 100% Pure Code SVG/CSS */}
        <div className="relative z-10 w-[236px] h-[236px] sm:w-[252px] sm:h-[252px] mx-auto bg-white rounded-[28px] shadow-[0_24px_48px_rgba(0,0,0,0.55)] p-4 flex items-center justify-center">
          {currentStation.id === 'bouskoura' && (
            <svg
              viewBox="0 0 240 240"
              className="w-full h-full"
              role="img"
              aria-label="Emblème Radio Bouskoura"
            >
              {/* Yellow outer crest rim */}
              <path
                d="M120 34 C166 34 202 68 202 114 C202 162 164 198 116 198 C68 198 34 162 34 114 C34 80 54 52 84 40 L94 56 C70 66 54 88 54 114 C54 150 82 178 116 178 C152 178 182 150 182 114 C182 78 154 54 120 54 Z"
                fill="#FACC15"
              />
              {/* Black energetic badge backdrop */}
              <ellipse cx="118" cy="120" rx="82" ry="74" fill="#0B0B0B" />
              {/* Yellow-gold rim ring */}
              <ellipse
                cx="118"
                cy="120"
                rx="82"
                ry="74"
                fill="none"
                stroke="#FACC15"
                strokeWidth="4.5"
              />
              {/* Stylized Signal / Acoustic Sphere Emblem in top right */}
              <g transform="translate(148, 22)">
                <circle cx="28" cy="24" r="19" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="4" />
                <circle cx="28" cy="24" r="16" fill="none" stroke="#FACC15" strokeWidth="2.5" />
                {/* Signal waves + acoustic core */}
                <path
                  d="M21 30 L-6 46 M24 19 L4 34 M31 15 L14 26"
                  stroke="#0B0B0B"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="28" cy="24" r="6" fill="#1DB954" />
                <path
                  d="M20 16 A11 11 0 0 1 36 16"
                  fill="none"
                  stroke="#0B0B0B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M20 32 A11 11 0 0 0 36 32"
                  fill="none"
                  stroke="#0B0B0B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </g>
              {/* Bold Athletic Slanted Typography */}
              <g transform="skewX(-8) rotate(-5 120 120)">
                <text
                  x="124"
                  y="108"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="800"
                  fontSize="34"
                  letterSpacing="-1"
                >
                  RADIO
                </text>
                <text
                  x="124"
                  y="144"
                  textAnchor="middle"
                  fill="#1DB954"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="800"
                  fontSize="26"
                  letterSpacing="-0.5"
                >
                  BOUSKOURA
                </text>
              </g>
              {/* Curved bottom tagline */}
              <text
                x="118"
                y="174"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="700"
                fontSize="11.5"
                letterSpacing="1.6"
              >
                MUSIC &apos;N&apos; CULTURE
              </text>
            </svg>
          )}

          {currentStation.id === 'mars-ifrane' && (
            <svg
              viewBox="0 0 240 240"
              className="w-full h-full"
              role="img"
              aria-label="Emblème Radio Mars Ifrane"
            >
              <ellipse cx="118" cy="122" rx="82" ry="72" fill="#0B0B0B" />
              <ellipse
                cx="118"
                cy="122"
                rx="82"
                ry="72"
                fill="none"
                stroke="#FACC15"
                strokeWidth="4.5"
              />
              <g transform="translate(150, 24)">
                <circle cx="24" cy="24" r="18" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="4" />
                <polygon points="24,14 31,20 28,29 20,29 17,20" fill="#0B0B0B" />
                <path
                  d="M14 29 L-6 44 M20 18 L2 32"
                  stroke="#0B0B0B"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
              <g transform="skewX(-8) rotate(-5 120 120)">
                <text
                  x="124"
                  y="108"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="800"
                  fontSize="36"
                >
                  RADIO
                </text>
                <text
                  x="124"
                  y="148"
                  textAnchor="middle"
                  fill="#FACC15"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="800"
                  fontSize="38"
                >
                  MARS
                </text>
              </g>
              <text
                x="118"
                y="176"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="700"
                fontSize="11.5"
                letterSpacing="1.6"
              >
                SPORT &apos;N&apos; MUSIC · IFRANE
              </text>
            </svg>
          )}

          {currentStation.id === 'ifrane' && (
            <svg
              viewBox="0 0 240 240"
              className="w-full h-full"
              role="img"
              aria-label="Emblème Radio Ifrane"
            >
              <ellipse cx="118" cy="122" rx="82" ry="72" fill="#112219" />
              <ellipse
                cx="118"
                cy="122"
                rx="82"
                ry="72"
                fill="none"
                stroke="#1DB954"
                strokeWidth="4.5"
              />
              {/* Stylized Atlas Cedar Tree */}
              <path
                d="M118 48 L138 78 L126 78 L146 104 L90 104 L110 78 L98 78 Z"
                fill="#1DB954"
                opacity="0.9"
              />
              <g transform="skewX(-8) rotate(-4 120 130)">
                <text
                  x="120"
                  y="134"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="800"
                  fontSize="28"
                >
                  RADIO
                </text>
                <text
                  x="120"
                  y="164"
                  textAnchor="middle"
                  fill="#FACC15"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="800"
                  fontSize="28"
                >
                  IFRANE
                </text>
              </g>
              <text
                x="118"
                y="184"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="700"
                fontSize="10.5"
                letterSpacing="1.4"
              >
                PATRIMOINE MOYEN ATLAS
              </text>
            </svg>
          )}
        </div>
      </div>

      {/* Live Status Badge ("En direct") */}
      <div className="flex justify-center mt-2">
        <div
          className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-md -skew-x-12 transition-colors duration-200 ${
            status === 'error'
              ? 'bg-amber-600 text-white'
              : isPlaying
                ? 'bg-[#D91E2A] text-white shadow-[0_6px_20px_rgba(217,30,42,0.4)]'
                : 'bg-[#991B1B]/90 text-white/95'
          }`}
          role="status"
          aria-live="polite"
        >
          <span
            className={`w-2 h-2 rounded-full bg-white skew-x-12 ${
              isPlaying ? 'opacity-100' : 'opacity-65'
            }`}
            aria-hidden="true"
          />
          <span className="skew-x-12 text-xs font-bold tracking-wide">
            {currentStation.streamUrl
              ? isLoading
                ? 'Connexion...'
                : isPlaying
                  ? 'En direct'
                  : status === 'error'
                    ? 'Flux indisponible'
                    : 'Prêt · Direct'
              : 'Fiche station'}
          </span>
          <span className="skew-x-12 flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
            <span
              className={`w-[2.5px] h-full bg-white rounded-full ${
                isPlaying ? 'animate-eq-1' : 'scale-y-35 opacity-60'
              }`}
            />
            <span
              className={`w-[2.5px] h-full bg-white rounded-full ${
                isPlaying ? 'animate-eq-2' : 'scale-y-60 opacity-60'
              }`}
            />
            <span
              className={`w-[2.5px] h-full bg-white rounded-full ${
                isPlaying ? 'animate-eq-3' : 'scale-y-45 opacity-60'
              }`}
            />
          </span>
        </div>
      </div>

      {/* Station Display Name & Unboxed Amber Metadata */}
      <div className="px-6 pt-3 pb-2 text-center">
        <h2 className="text-[28px] sm:text-[31px] font-extrabold italic uppercase tracking-tight text-white leading-tight">
          {currentStation.name}
        </h2>
        <p className="mt-1.5 text-xs sm:text-[13px] font-mono tabular-nums tracking-wide text-[#EAB308]">
          {currentStation.frequency}
          <span className="mx-2 text-[#EAB308]/60" aria-hidden="true">
            ·
          </span>
          {currentStation.city}
          <span className="mx-2 text-[#EAB308]/60" aria-hidden="true">
            ·
          </span>
          {currentStation.genre}
        </p>

        {/* Live Listening Duration or Error Retry Prompt */}
        {status === 'error' && currentStation.streamUrl && (
          <div className="mt-3 flex items-center justify-center gap-3 text-xs text-amber-200">
            <span>Impossible de joindre le flux MP3.</span>
            <button
              type="button"
              onClick={() => void startStream()}
              className="inline-flex items-center gap-1 underline font-semibold hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Réessayer
            </button>
          </div>
        )}

        {!currentStation.streamUrl && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => handleSelectStation(0)}
              className="text-[#1DB954] hover:underline font-semibold cursor-pointer"
            >
              Revenir au direct Radio Bouskoura
            </button>
            <span className="text-white/30" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => onSelectArticleSection(currentStation.articleSectionId)}
              className="text-white/80 hover:text-white underline cursor-pointer"
            >
              Lire son histoire
            </button>
          </div>
        )}

        {isPlaying && elapsedSec > 0 && (
          <p className="mt-2 text-[11px] font-mono tabular-nums text-white/55">
            Écoute en cours · {formatTimer(elapsedSec)}
            {sleepRemainingSec !== null && (
              <>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                Arrêt dans {formatTimer(sleepRemainingSec)}
              </>
            )}
          </p>
        )}
      </div>

      {/* Primary Transport Row */}
      <div className="px-6 pt-3 pb-4 flex items-center justify-between">
        {/* Heart Favorite */}
        <button
          type="button"
          onClick={toggleFavorite}
          className="w-11 h-11 inline-flex items-center justify-center rounded-full hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
          aria-label={
            isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'
          }
          aria-pressed={isFavorite}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isFavorite ? 'fill-[#D91E2A] text-[#D91E2A]' : 'text-white/85'
            }`}
          />
        </button>

        {/* Previous Station */}
        <button
          type="button"
          onClick={handlePrevStation}
          className="w-11 h-11 inline-flex items-center justify-center rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
          aria-label="Station précédente"
        >
          <SkipBack className="w-6 h-6 fill-white" />
        </button>

        {/* Center Emerald Green Play / Pause Button */}
        <button
          type="button"
          onClick={togglePlay}
          className="w-[74px] h-[74px] rounded-full bg-[#1DB954] hover:bg-[#22c95d] active:scale-95 text-white flex items-center justify-center shadow-[0_12px_32px_rgba(29,185,84,0.4)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
          aria-label={
            isLoading
              ? 'Connexion au direct en cours'
              : isPlaying
                ? 'Mettre en pause le direct'
                : 'Lancer Radio Bouskoura en direct'
          }
        >
          {isLoading ? (
            <Loader2 className="w-8 h-8 animate-spin" />
          ) : isPlaying ? (
            <Pause className="w-8 h-8 fill-white stroke-white" />
          ) : (
            <Play className="w-8 h-8 fill-white stroke-white translate-x-0.5" />
          )}
        </button>

        {/* Next Station */}
        <button
          type="button"
          onClick={handleNextStation}
          className="w-11 h-11 inline-flex items-center justify-center rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
          aria-label="Station suivante"
        >
          <SkipForward className="w-6 h-6 fill-white" />
        </button>

        {/* Volume & Stream Info Drawer Toggle */}
        <button
          type="button"
          onClick={() => setShowDetailsPanel((prev) => !prev)}
          className={`w-11 h-11 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] ${
            showDetailsPanel
              ? 'bg-white/15 text-[#1DB954]'
              : 'hover:bg-white/10 text-white/85'
          }`}
          aria-label="Volume et informations du flux"
          aria-expanded={showDetailsPanel}
        >
          <ListPlus className="w-5 h-5" />
        </button>
      </div>

      {/* Secondary Bottom Utility Row (Sleep Timer, Share, Copy Link) */}
      <div className="px-6 pb-6 pt-1 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => {
            setShowSleepMenu((prev) => !prev);
            setShowStationsDrawer(false);
          }}
          className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] ${
            sleepRemainingSec !== null
              ? 'bg-[#1DB954]/20 border-[#1DB954]/50 text-[#1DB954]'
              : 'bg-white/[0.07] hover:bg-white/[0.14] border-white/10 text-white/85'
          }`}
          aria-label="Minuterie de mise en veille"
          aria-expanded={showSleepMenu}
        >
          <Moon className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => void handleShare()}
          className="w-11 h-11 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 flex items-center justify-center text-white/85 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
          aria-label="Partager Radio Bouskoura"
        >
          <Share2 className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => void handleCopyLink()}
          className="w-11 h-11 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 flex items-center justify-center text-white/85 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
          aria-label="Copier l'URL du streaming direct"
        >
          <Link2 className="w-4 h-4" />
        </button>
      </div>

      {/* Always-accessible compact Volume Bar + Optional Details Panel */}
      {showDetailsPanel && (
        <div className="px-6 pb-6 pt-2 border-t border-white/10 bg-black/25 space-y-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg hover:bg-white/10 text-white/80 cursor-pointer"
              aria-label={isMuted ? 'Réactiver le son' : 'Couper le son'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-amber-400" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#1DB954]" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setIsMuted(false);
                setVolume(Number(e.target.value));
              }}
              aria-label="Réglage du volume"
              className="w-full accent-[#1DB954] cursor-pointer h-1.5 bg-white/15 rounded-lg"
            />
            <span className="text-xs font-mono tabular-nums text-white/70 w-9 text-right">
              {Math.round((isMuted ? 0 : volume) * 100)}%
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-white/60 font-mono">
            <span>Flux MP3 direct</span>
            <span className="truncate max-w-[210px] text-white/80">
              mustaphi.ai.studio//stream.mp3
            </span>
          </div>
        </div>
      )}

      {/* Sleep Timer Quick Selector */}
      {showSleepMenu && (
        <div className="px-6 pb-5 pt-3 border-t border-white/10 bg-black/35">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-white/90">
              Minuterie de veille
            </span>
            <button
              type="button"
              onClick={() => setShowSleepMenu(false)}
              className="text-white/60 hover:text-white cursor-pointer"
              aria-label="Fermer la minuterie"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[15, 30, 60].map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => {
                  setSleepRemainingSec(mins * 60);
                  setShowSleepMenu(false);
                  showFeedback(`Arrêt automatique programmé dans ${mins} min`);
                }}
                className="py-2 rounded-lg bg-white/10 hover:bg-[#1DB954] text-xs font-mono font-medium transition-colors cursor-pointer"
              >
                {mins}m
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setSleepRemainingSec(null);
                setShowSleepMenu(false);
                showFeedback('Minuterie désactivée');
              }}
              className="py-2 rounded-lg bg-white/5 hover:bg-white/15 text-xs font-medium text-white/75 transition-colors cursor-pointer"
            >
              Arrêt
            </button>
          </div>
        </div>
      )}

      {/* Inline Feedback Toast */}
      {feedbackMessage && (
        <div
          className="mx-5 mb-4 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-center text-xs text-white/90"
          role="status"
          aria-live="polite"
        >
          {feedbackMessage}
        </div>
      )}

      {/* "Toutes les radios" Overlay Drawer inside Player */}
      {showStationsDrawer && (
        <div className="absolute inset-0 z-30 bg-[#14100E]/95 backdrop-blur-md p-6 flex flex-col">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <h3 className="text-base font-bold text-white">
                Stations &amp; Repères FM
              </h3>
              <p className="text-xs text-white/60 mt-0.5">
                Sélectionnez Radio Bouskoura pour le flux MP3 direct
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowStationsDrawer(false)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
              aria-label="Fermer la liste des radios"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 space-y-2.5 flex-1 overflow-y-auto">
            {STATIONS.map((station, idx) => {
              const active = idx === stationIndex;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => handleSelectStation(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-[#1DB954]/15 border-[#1DB954]/60'
                      : 'bg-white/[0.04] hover:bg-white/[0.09] border-white/10'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white truncate">
                        {station.name}
                      </span>
                    </div>
                    <p className="text-xs text-white/65 font-mono mt-1">
                      {station.frequency} · {station.city} · {station.genre}
                    </p>
                  </div>
                  <span className="text-xs font-semibold shrink-0 text-[#1DB954]">
                    {station.streamUrl ? 'Flux direct' : 'Article'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
