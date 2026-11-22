import { useEffect, useState } from "react";
import { config } from "./data/config";
import { clues } from "./data/clues";
import { isEvidenceAvailable, validateProgress } from "./lib/game";
import Countdown from "./components/Countdown";
import MysteryBoard from "./components/MysteryBoard";
import ClueModal from "./components/ClueModal";
import SecretReveal from "./components/SecretReveal";
import DailyRoulette from "./components/DailyRoulette";
import useSubtleReveal from "./lib/useSubtleReveal";
import WelcomeScreen from "./components/WelcomeScreen";

function loadProgress() {
  try {
    return validateProgress(
      JSON.parse(localStorage.getItem(`${config.storageKey}:evidence-codes:v1`)),
    ).filter(id => id !== "inicio" || localStorage.getItem(`${config.storageKey}:first-evidence-answer`) === config.firstEvidenceAnswer);
  } catch {
    return [];
  }
}
export default function App() {
  const [entered, setEntered] = useState(false);
  return entered ? <MysteryExperience /> : <WelcomeScreen onEnter={() => setEntered(true)} />;
}

function MysteryExperience() {
  useSubtleReveal();
  const [solved, setSolved] = useState(loadProgress);
  const [evidenceAccess, setEvidenceAccess] = useState(() => {
    try {
      return localStorage.getItem(`${config.storageKey}:evidence-access`) === config.evidenceAnswer;
    } catch {
      return false;
    }
  });
  const [activeClue, setActiveClue] = useState(null);
  const [storageError, setStorageError] = useState(false);
  const [resetting, setResetting] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(`${config.storageKey}:evidence-codes:v1`, JSON.stringify(solved));
      if (evidenceAccess) {
        localStorage.setItem(`${config.storageKey}:evidence-access`, config.evidenceAnswer);
      } else {
        localStorage.removeItem(`${config.storageKey}:evidence-access`);
      }
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [solved, evidenceAccess]);
  useEffect(() => {
    document.title = `El misterio del cumpleaños de ${config.name} · Proyecto N`;
    window.scrollTo(0, 0);
  }, []);
  function solve(id) {
    const clue = clues.find((item) => item.id === id);
    if (evidenceAccess && clue && isEvidenceAvailable(clue)) {
      if (id === "inicio") {
        try { localStorage.setItem(`${config.storageKey}:first-evidence-answer`, config.firstEvidenceAnswer); } catch { setStorageError(true); }
      }
      setSolved((current) =>
        current.includes(id) ? current : [...current, id],
      );
    }
  }
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#">
          Natalia Ospina<span className="brand-divider">/</span>
          <span className="brand-subtitle">un misterio hecho para ti</span>
        </a>
        <span className="header-note">
          <span /> EXPEDIENTE EN CURSO
        </span>
      </header>
      <main className="main-container">
        <section className="hero">
          <span className="eyebrow hero-eyebrow">
            CONFIDENCIAL, CON MUCHO CARIÑO
          </span>
          <h1>
            El misterio del cumpleaños
            <br />
            de{" "}
            <em>
              {config.name}
              <span className="title-heart" aria-hidden="true">
                ♡
              </span>
            </em>
          </h1>
          <p>
            Hay historias que no se cuentan de golpe.
            <br />
            Se descubren pista a pista. Y esta… empieza contigo.
          </p>
          <a href="#investigacion" className="hero-link">
            ¿Lista para seguir las señales? <span>↓</span>
          </a>
          <span className="hero-margin handwritten" aria-hidden="true">
            esto es solo para ti ♡
          </span>
        </section>
        <Countdown />
        <section id="investigacion" className="investigation">
          <div className="section-heading">
            <div>
              <span className="eyebrow">01 / SIGUE EL HILO</span>
              <h2>
                El tablero de los secretos<span>✧</span>
              </h2>
            </div>
            <div className="progress">
              <span>
                <b>{solved.length.toString().padStart(2, "0")}</b> / 05 pistas
                descubiertas
              </span>
              <div
                role="progressbar"
                aria-label="Progreso de la investigación"
                aria-valuemin={0}
                aria-valuemax={5}
                aria-valuenow={solved.length}
              >
                <i
                  style={{ width: `${(solved.length / clues.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
          <p className="section-intro">
            Toca una pista para investigar. Cada descubrimiento te acercará un
            poquito más.
          </p>
          <MysteryBoard
            evidenceAccess={evidenceAccess}
            onUnlock={() => setEvidenceAccess(true)}
            solved={solved}
            onOpen={(clue) => {
              if (evidenceAccess && isEvidenceAvailable(clue)) setActiveClue(clue);
            }}
          />
          <div className="board-caption">
            <span>✧ Las mejores cosas se descubren con curiosidad.</span>
            <span>5 PISTAS · 1 GRAN SECRETO</span>
          </div>
        </section>
        <DailyRoulette />
        <SecretReveal />
        {storageError && (
          <p className="error" role="status">
            El navegador no permite guardar el progreso. Podrás continuar, pero
            se perderá al recargar.
          </p>
        )}
        <footer>
          <span>
            Hecho con pistas, nervios y un poquito de magia. <b>♡</b>
          </span>
          {resetting ? (
            <div className="reset-confirm">
              <span>¿Borrar el progreso?</span>
              <button
                onClick={() => {
                  setSolved([]);
                  setEvidenceAccess(false);
                  setActiveClue(null);
                  setResetting(false);
                }}
              >
                Sí, reiniciar
              </button>
              <button onClick={() => setResetting(false)}>Cancelar</button>
            </div>
          ) : (
            <button onClick={() => setResetting(true)}>
              ↻ Reiniciar experiencia
            </button>
          )}
        </footer>
      </main>
      {activeClue && (
        <ClueModal
          key={activeClue.id}
          clue={activeClue}
          solved={solved.includes(activeClue.id)}
          onSolve={solve}
          onClose={() => setActiveClue(null)}
        />
      )}
    </>
  );
}
