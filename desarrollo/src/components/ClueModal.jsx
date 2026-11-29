import { useEffect, useRef, useState } from "react";
import { normalize, isEvidenceAvailable } from "../lib/game";
export default function ClueModal({ clue, solved, onSolve, onClose }) {
  const dialog = useRef(null);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [accessVerified, setAccessVerified] = useState(false);
  const [gaveUp, setGaveUp] = useState(false);
  const needsAccessCode = Boolean(clue.accessCode) && !accessVerified;
  useEffect(() => {
    const previous = document.activeElement;
    dialog.current.showModal();
    return () => previous?.focus();
  }, []);
  function submit(event) {
    event.preventDefault();
    if (!isEvidenceAvailable(clue)) {
      setError("Esta evidencia estará disponible el 8 de noviembre de 2026.");
      return;
    }
    if (needsAccessCode) {
      if (normalize(answer) !== normalize(clue.accessCode)) {
        setError("Ese código no coincide. Revísalo e inténtalo de nuevo.");
        return;
      }
      setAccessVerified(true);
      setAnswer("");
      setError("");
      return;
    }
    if (clue.code && normalize(answer) !== normalize(clue.code)) {
      setError(clue.question ? "Todavía no es esa palabra. Escucha de nuevo e inténtalo otra vez." : "El código no coincide. Inténtalo de nuevo.");
      return;
    }
    setError("");
    onSolve(clue.id);
  }
  return (
    <dialog
      ref={dialog}
      className="clue-modal"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        className="close-button"
        onClick={onClose}
        aria-label="Cerrar pista"
      >
        ×
      </button>
      <span className="eyebrow">PROYECTO N / EVIDENCIA ENCONTRADA</span>
      <span className="modal-symbol" aria-hidden="true">
        {solved && !needsAccessCode ? "♡" : "✧"}
      </span>
      <h2>{clue.title}</h2>
      <p className="clue-modal-content">{needsAccessCode ? "Introduce el código que acompaña el regalo que encontraste para continuar." : clue.question && !solved ? clue.prompt : clue.content}</p>
      {clue.giveUpMessage && gaveUp ? (
        <div className="clue-give-up-screen" role="status">
          <p>{clue.giveUpMessage}</p>
          <button className="primary" onClick={() => { onSolve(clue.id); onClose(); }}>
            {clue.nextButtonLabel || "Seguir al siguiente misterio"}
          </button>
        </div>
      ) : solved && !needsAccessCode ? (
        <div className={`success${clue.revealImage ? " clue-cinema-reveal" : ""}`} role="status">
          <p>✓ {clue.success}</p>
          {clue.revealImage && (
            <figure className="clue-cinema-ticket">
              <img src={clue.revealImage} alt={clue.revealImageAlt || "Invitación especial"} />
              <figcaption>Una noche de cine para los dos · Asientos H14 y H15 ♡</figcaption>
            </figure>
          )}
          <button className="primary" onClick={onClose}>
            {clue.nextButtonLabel || "Volver al tablero"}
          </button>
        </div>
      ) : clue.giveUpMessage ? (
        <div className="clue-riddle-actions">
          <button className="primary" type="button" onClick={() => setGaveUp(true)}>
            Me rindo
          </button>
          <button className="secondary" type="button" onClick={() => onSolve(clue.id)}>
            Descubierto
          </button>
        </div>
      ) : (
        <form onSubmit={submit}>
          {clue.code && (
            <>
              <label htmlFor="answer">{needsAccessCode ? "Código de acceso" : clue.question || "Código de la evidencia"}</label>
              <input
                id="answer"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                autoComplete="off"
                required
                aria-describedby="hint answer-error"
              />
              <p id="hint" className="hint">
                {needsAccessCode ? "Busca el código junto a tu regalo." : clue.hint}
              </p>
            </>
          )}
          <p id="answer-error" className="error" role="alert">
            {error}
          </p>
          <button className="primary" type="submit">
            {needsAccessCode ? "Validar código" : clue.code && clue.question ? "Comprobar respuesta" : "Descubierto"}{" "}
            
          </button>
        </form>
      )}
    </dialog>
  );
}
