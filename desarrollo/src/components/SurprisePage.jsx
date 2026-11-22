import { useEffect, useState } from "react";
import InvitationPreview from "./InvitationPreview";
import { config } from "../data/config";
import useSubtleReveal from "../lib/useSubtleReveal";

export default function SurprisePage() {
  useSubtleReveal();
  const [authorized] = useState(() => {
    try { return sessionStorage.getItem(`${config.storageKey}:question-access`) === "unlocked"; }
    catch { return false; }
  });
  const [stage, setStage] = useState(-1);
  const [musicStartedAt, setMusicStartedAt] = useState(() => window.proyectoNMusicStartedAt ?? null);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!authorized) {
      window.location.replace("./index.html");
      return;
    }
    document.title = "Una pequeña pregunta… · Natalia Ospina";
    const onMusicStarted = () => setMusicStartedAt(window.proyectoNMusicStartedAt ?? performance.now());
    window.addEventListener("proyecto-n:music-started", onMusicStarted);
    if (window.proyectoNMusicStartedAt != null) onMusicStarted();
    return () => window.removeEventListener("proyecto-n:music-started", onMusicStarted);
  }, [authorized]);

  useEffect(() => {
    if (!authorized || musicStartedAt === null) return;
    const elapsed = performance.now() - musicStartedAt;
    const timers = [
      setTimeout(() => setStage(0), Math.max(0, 2000 - elapsed)),
      setTimeout(() => setStage(1), Math.max(0, 4000 - elapsed)),
      // La ultima frase aparece ocho segundos despues de la segunda.
      setTimeout(() => setStage(2), Math.max(0, 12000 - elapsed)),
      setTimeout(() => setStage(3), Math.max(0, 13800 - elapsed)),
    ];
    return () => timers.forEach(clearTimeout);
  }, [authorized, musicStartedAt]);

  if (!authorized) return null;
  return (
    <main className="surprise-page">
      <a className="surprise-back" href="./index.html">← Volver al expediente</a>
      <section className="surprise-paper" aria-labelledby={previewOpen ? "invitation-title" : "surprise-title"}>
        {previewOpen ? <InvitationPreview inline initiallyUnlocked /> : <>
        <span className="eyebrow">SOLO ENTRE TÚ Y YO</span>
        <span className="surprise-heart" aria-hidden="true">♡</span>
        <div className="surprise-story" aria-live="polite" aria-atomic="true">
          <h1 id="surprise-title" className="surprise-title-slot" aria-hidden={stage < 0}>
            {stage >= 0 && <span className="surprise-title-text">Quería <em>preguntarte</em></span>}
          </h1>
          <div className="surprise-second-slot">
            {stage >= 1 && <p className="surprise-line">Si tú, ¿quieres ser mi…?</p>}
          </div>
          <div className="surprise-joke-slot">
            {stage >= 2 && <p className="surprise-joke handwritten">JAJAJAJAJAJAJAJAJAJAJA</p>}
          </div>
        </div>
        <div className="surprise-actions">
          {stage < 0 ? (
            musicStartedAt === null && <p className="surprise-start-hint handwritten">Toca la página para comenzar ♡</p>
          ) : stage < 3 ? null : (
            <button className="primary surprise-continue" onClick={() => { setPreviewOpen(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Continuar</button>
          )}
        </div>
        </>}
      </section>
    </main>
  );
}
