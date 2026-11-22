import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import InvitationPreview from "./InvitationPreview";
import { config } from "../data/config";

export default function SurprisePage() {
  const [authorized] = useState(() => {
    try { return sessionStorage.getItem(`${config.storageKey}:question-access`) === "unlocked"; }
    catch { return false; }
  });
  const [stage, setStage] = useState(-1);
  const [musicStartedAt, setMusicStartedAt] = useState(() => window.proyectoNMusicStartedAt ?? null);
  const [answer, setAnswer] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [noPosition, setNoPosition] = useState(null);

  useEffect(() => {
    const reset = () => setNoPosition(null);
    window.addEventListener("resize", reset);
    window.visualViewport?.addEventListener("resize", reset);
    return () => {
      window.removeEventListener("resize", reset);
      window.visualViewport?.removeEventListener("resize", reset);
    };
  }, []);

  function moveNo(event) {
    const { width, height } = event.currentTarget.getBoundingClientRect();
    const viewport = window.visualViewport;
    const left = (viewport?.offsetLeft || 0) + 16;
    const top = (viewport?.offsetTop || 0) + 16;
    const maxLeft = left + Math.max(0, (viewport?.width || window.innerWidth) - width - 32);
    const maxTop = top + Math.max(0, (viewport?.height || window.innerHeight) - height - 32);
    const protectedRects = [...document.querySelectorAll(".surprise-answers .primary, .surprise-back, .music-controls")]
      .map((element) => element.getBoundingClientRect());
    for (let attempt = 0; attempt < 60; attempt++) {
      const x = left + Math.random() * (maxLeft - left);
      const y = top + Math.random() * (maxTop - top);
      const overlaps = protectedRects.some((rect) => x < rect.right + 14 && x + width > rect.left - 14 && y < rect.bottom + 14 && y + height > rect.top - 14);
      const nearPointer = Math.abs(x + width / 2 - event.clientX) < width && Math.abs(y + height / 2 - event.clientY) < height + 20;
      if (!overlaps && !nearPointer) {
        setNoPosition({ position: "fixed", left: `${x}px`, top: `${y}px`, zIndex: 8 });
        break;
      }
    }
  }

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
  const noButton = (
    <button className="surprise-no" style={noPosition || undefined}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") moveNo(event); }}
      onPointerDown={(event) => { event.preventDefault(); moveNo(event); }}
      onClick={moveNo}>No</button>
  );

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
            {stage >= 2 && <p className="surprise-joke handwritten">Mi cita ♡</p>}
          </div>
        </div>
        <div className="surprise-actions">
          {stage < 0 ? (
            musicStartedAt === null && <p className="surprise-start-hint handwritten">Toca la página para comenzar ♡</p>
          ) : stage < 3 ? (
            <div className="surprise-answers" role="group" aria-label="Tu respuesta">
              <button className={`primary ${answer === "yes" ? "answer-selected" : ""}`}
                aria-pressed={answer === "yes"} onClick={() => setAnswer("yes")}>Sí</button>
              {noPosition ? createPortal(noButton, document.body) : noButton}
            </div>
          ) : (
            <button className="primary surprise-continue" onClick={() => { setPreviewOpen(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Continuar</button>
          )}
        </div>
        </>}
      </section>
    </main>
  );
}
