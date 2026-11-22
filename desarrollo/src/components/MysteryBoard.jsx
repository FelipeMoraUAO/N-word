import EvidenceGate from "./EvidenceGate";
import ClueCard from "./ClueCard";
import { useEffect, useState } from "react";
import { clues } from "../data/clues";
import { isEvidenceAvailable } from "../lib/game";
export default function MysteryBoard({ solved, onOpen, evidenceAccess = false, onUnlock }) {
  const [unlocking, setUnlocking] = useState(false);
  useEffect(() => {
    if (!unlocking) return;
    const timer = setTimeout(() => { onUnlock(); setUnlocking(false); }, 650);
    return () => clearTimeout(timer);
  }, [unlocking, onUnlock]);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <section className={`board ${evidenceAccess ? "" : unlocking ? "board-gated board-unlocking" : "board-gated"}`} aria-label="Tablero interactivo de pistas">
      {!evidenceAccess && <div className="evidence-gate-overlay"><EvidenceGate onUnlock={() => setUnlocking(true)} /></div>}
      <div className="board-grid" aria-hidden="true" />
      <svg
        className="threads"
        viewBox="0 0 1100 690"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className={solved.length > 0 ? "active" : ""}
          d="M190 225 L535 200 L870 220 L340 510 L755 515"
        />
      </svg>
      <span className="board-label">ARCHIVO PERSONAL / SOLO PARA NATALIA</span>
      <span className="board-doodle doodle-one" aria-hidden="true">
        ✧
      </span>
      <span className="board-doodle doodle-two handwritten" aria-hidden="true">
        sigue tu intuición
      </span>
      <div className="cards">
        {clues.map((clue, index) => (
          <ClueCard
            key={clue.id}
            clue={clue}
            index={index}
            unlocked={evidenceAccess && isEvidenceAvailable(clue, now)}
            solved={solved.includes(clue.id)}
            onOpen={onOpen}
          />
        ))}
      </div>
      <span className="board-footnote">
        P. D. Nada aquí está puesto por casualidad. ♡
      </span>
    </section>
  );
}
