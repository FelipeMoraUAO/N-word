import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { config } from "../data/config";
export default function DateInvitation({ onBack }) {
  const [accepted, setAccepted] = useState(false);
  const [position, setPosition] = useState(null);
  useEffect(() => {
    const resetPosition = () => setPosition(null);
    window.addEventListener("resize", resetPosition);
    return () => window.removeEventListener("resize", resetPosition);
  }, []);
  function escape() {
    setPosition({
      position: "fixed",
      left: `${16 + Math.random() * Math.max(0, window.innerWidth - 116)}px`,
      top: `${70 + Math.random() * Math.max(0, window.innerHeight - 170)}px`,
    });
  }
  const noButton = (
    <button
      className="no-button"
      style={position || {}}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") escape();
      }}
      onPointerDown={(e) => {
        e.preventDefault();
        escape();
      }}
      onClick={escape}
    >
      NO
    </button>
  );
  return (
    <main className="invitation">
      <button className="back-button" onClick={onBack}>
        ← Volver al expediente
      </button>
      <div className="floating-hearts" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} style={{ "--i": i }}>
            ♡
          </span>
        ))}
      </div>
      <section className="invitation-paper">
        <span className="eyebrow">EXPEDIENTE RESUELTO · CORAZÓN ABIERTO</span>
        <div className="big-heart" aria-hidden="true">
          ♥
        </div>
        <p className="handwritten">Para ti, {config.name}</p>
        {accepted ? (
          <>
            <h1>
              Entonces…
              <br />
              <em>es una cita.</em>
            </h1>
            <p role="status">{config.celebration}</p>
            <span className="celebration" aria-hidden="true">
              ✧ ♡ ✧ ♡ ✧
            </span>
          </>
        ) : (
          <>
            <h1>
              {config.name},<br />
              <em>{config.invitation}</em>
            </h1>
            <p>Esta era la sorpresa al final de todas las pistas.</p>
            <div className="invitation-actions">
              <button
                className="primary yes-button"
                onClick={() => setAccepted(true)}
              >
                SÍ, quiero ♡
              </button>
              {position ? createPortal(noButton, document.body) : noButton}
            </div>
            <small>
              Puedes volver al tablero o cerrar la página cuando quieras.
            </small>
          </>
        )}
      </section>
    </main>
  );
}
