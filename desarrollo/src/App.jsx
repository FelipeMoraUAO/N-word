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
import useBirthdayMode from "./lib/useBirthdayMode";

function BirthdayPageDecor() {
  return <div className="birthday-page-decor" aria-hidden="true">
    {Array.from({ length: 14 }, (_, index) => <span
      key={`balloon-${index}`}
      className={`page-balloon balloon-${index % 9}`}
      style={{
        left: `${[2, 7, 94, 98, 4, 96, 1, 91, 8, 97, 3, 93, 6, 95][index]}%`,
        top: `${(index * 23 + 7) % 94}%`,
        "--size": `${34 + (index % 4) * 10}px`,
        "--float": `${index % 2 ? 12 : -13}px`,
        "--bob-delay": `${index * -0.7}s`,
      }}><i /></span>)}
    {Array.from({ length: 22 }, (_, index) => <span
      key={`confetti-${index}`}
      className="page-confetti"
      style={{
        left: `${(index * 47 + 9) % 100}%`,
        top: `${(index * 31 + 14) % 100}%`,
        "--confetti-delay": `${(index % 8) * -0.4}s`,
      }} />)}
  </div>;
}

const MEMORY_KEY = `${config.storageKey}:birthday-memories:v1`;

function readAlbumImage(file, onReady) {
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 1400 / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      onReady(canvas.toDataURL("image/jpeg", 0.78));
    };
    image.src = String(reader.result);
  };
  reader.readAsDataURL(file);
}

function BirthdayAlbum() {
  const [isOpen, setIsOpen] = useState(false);
  const [memories, setMemories] = useState(() => {
    try { return JSON.parse(localStorage.getItem(MEMORY_KEY) || "[]"); } catch { return []; }
  });
  const [draftCaption, setDraftCaption] = useState("");
  const [draftImage, setDraftImage] = useState("");
  const [error, setError] = useState("");

  function save(next) {
    try {
      localStorage.setItem(MEMORY_KEY, JSON.stringify(next));
      setMemories(next);
      setError("");
    } catch {
      setError("Esta foto es demasiado grande para guardarla. Prueba con una imagen más pequeña.");
    }
  }

  function addMemory(event) {
    event.preventDefault();
    if (!draftImage) return;
    save([...memories, { id: `${Date.now()}-${Math.random()}`, image: draftImage, caption: draftCaption.trim() }]);
    setDraftImage("");
    setDraftCaption("");
    event.currentTarget.reset();
  }

  return <section className={`birthday-album${isOpen ? " is-open" : ""}`} aria-labelledby="birthday-album-title">
    <div className="birthday-book-shell">
      <div className="birthday-book-inside">
        <div className="birthday-album-heading">
          <span className="eyebrow">RECUERDOS BONITOS</span>
          <h2 id="birthday-album-title">Nuestro álbum <span aria-hidden="true">♡</span></h2>
          <p>Un lugar para guardar fotos y las historias que vienen con ellas.</p>
          <button className="birthday-album-close" type="button" onClick={() => setIsOpen(false)}>Cerrar álbum</button>
        </div>
        <div className="birthday-memory-grid">
      {memories.map((memory) => <figure className="birthday-memory" key={memory.id}>
        <img src={memory.image} alt={memory.caption || "Recuerdo"} />
        <figcaption>{memory.caption || "Un recuerdo para guardar ♡"}</figcaption>
        <button type="button" aria-label="Eliminar recuerdo" onClick={() => save(memories.filter(item => item.id !== memory.id))}>×</button>
      </figure>)}
      <form className="birthday-memory-add" onSubmit={addMemory}>
        <label className="birthday-memory-upload">
          {draftImage ? <img src={draftImage} alt="Vista previa de la foto" /> : <><span aria-hidden="true">＋</span><b>Agrega una foto</b><small>Toca para elegirla</small></>}
          <input type="file" accept="image/*" onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            readAlbumImage(file, setDraftImage);
          }} />
        </label>
        <input className="birthday-memory-caption" value={draftCaption} onChange={event => setDraftCaption(event.target.value)} placeholder="Escribe qué hace especial este recuerdo…" aria-label="Texto para la foto" />
        <button className="birthday-memory-save" type="submit" disabled={!draftImage}>Guardar recuerdo ♡</button>
      </form>
        </div>
        {error && <p className="birthday-album-error" role="alert">{error}</p>}
      </div>
      <button className="birthday-album-cover" type="button" aria-label="Abrir álbum de recuerdos" onClick={() => setIsOpen(true)} tabIndex={isOpen ? -1 : 0}>
        <span className="birthday-album-cover-frame"><span className="birthday-album-cover-sparkle">✦</span><span className="eyebrow">RECUERDOS BONITOS</span><strong>Nuestro<br />álbum</strong><span className="birthday-album-cover-heart">♡</span><small>Para Natalia · 22 años</small></span>
      </button>
    </div>
  </section>;
}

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
  const birthdayMode = useBirthdayMode();
  return entered
    ? <MysteryExperience birthdayMode={birthdayMode} />
    : <WelcomeScreen birthdayMode={birthdayMode} onEnter={() => setEntered(true)} />;
}

function MysteryExperience({ birthdayMode }) {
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
    document.title = birthdayMode
      ? `¡Feliz cumpleaños, ${config.name}! · Proyecto N`
      : `El misterio del cumpleaños de ${config.name} · Proyecto N`;
    document.body.classList.toggle("birthday-active", birthdayMode);
    return () => document.body.classList.remove("birthday-active");
  }, [birthdayMode]);
  useEffect(() => {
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
      {birthdayMode && <BirthdayPageDecor />}
      <header className="site-header">
        <a className="brand" href="#">
          Natalia Ospina<span className="brand-divider">/</span>
          <span className="brand-subtitle">un misterio hecho para ti</span>
        </a>
        <span className="header-note">
          <span /> {birthdayMode ? "HOY CELEBRAMOS" : "EXPEDIENTE EN CURSO"}
        </span>
      </header>
      <main className="main-container">
        <section className={`hero${birthdayMode ? " birthday-hero" : ""}`}>
          {birthdayMode && <div className="birthday-decor" aria-hidden="true">
            <span className="birthday-balloon party-balloon-one"><i /></span>
            <span className="birthday-balloon party-balloon-two"><i /></span>
            <span className="birthday-balloon party-balloon-three"><i /></span>
            <span className="birthday-balloon party-balloon-four"><i /></span>
            <span className="birthday-balloon party-balloon-five"><i /></span>
            <span className="party-confetti confetti-one">✦</span>
            <span className="party-confetti confetti-two">✧</span>
            <span className="party-confetti confetti-three">✦</span>
            <span className="party-confetti confetti-four">✧</span>
          </div>}
          {birthdayMode && <div className="birthday-number-wrap" aria-hidden="true">
            <img className="birthday-number-balloons" src="./assets/images/birthday-22-balloons-cutout.png" alt="" />
            <span className="number-heart heart-one">♡</span>
            <span className="number-heart heart-two">♥</span>
            <span className="number-heart heart-three">♡</span>
            <span className="number-heart heart-four">♥</span>
            <span className="number-heart heart-five">♡</span>
          </div>}
          <span className="eyebrow hero-eyebrow">
            {birthdayMode ? "HOY ES TU DÍA" : "CONFIDENCIAL, CON MUCHO CARIÑO"}
          </span>
          <h1 className={birthdayMode ? "birthday-headline" : undefined}>
            {birthdayMode ? (
              <>¡Feliz cumpleaños,<br /><em>princesa<span className="title-heart" aria-hidden="true">♡</span></em><span className="birthday-name-inline">{config.name}</span></>
            ) : (
              <>El misterio del cumpleaños<br />de <em>{config.name}<span className="title-heart" aria-hidden="true">♡</span></em></>
            )}
          </h1>
          <p>
            {birthdayMode
              ? <>{config.name}, hoy todo el brillo es tuyo.<br />Que este nuevo año te regale momentos inolvidables.</>
              : <>Hay historias que no se cuentan de golpe.<br />Se descubren pista a pista. Y esta… empieza contigo.</>}
          </p>
          <a href="#investigacion" className="hero-link">
            {birthdayMode ? "Tus sorpresas te esperan" : "¿Lista para seguir las señales?"} <span>↓</span>
          </a>
          <span className="hero-margin handwritten" aria-hidden="true">
            ¡Felices 22! ♡
          </span>
        </section>
        {!birthdayMode && <Countdown />}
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
        {birthdayMode && <BirthdayAlbum />}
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
