import { useEffect, useRef, useState } from "react";
import { normalize, isEvidenceAvailable } from "../lib/game";
export default function ClueModal({ clue, solved, onSolve, onClose }) {
  const dialog = useRef(null);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [accessVerified, setAccessVerified] = useState(false);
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
    if (!clue.code || normalize(answer) !== normalize(clue.code)) {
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
      <p>{needsAccessCode ? "Introduce el código que acompaña el regalo que encontraste para continuar." : clue.question && !solved ? clue.prompt : clue.content}</p>
      {solved && !needsAccessCode ? (
        <div className="success" role="status">
          <p>✓ {clue.success}</p>
          <button className="primary" onClick={onClose}>
            Volver al tablero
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
            {needsAccessCode ? "Validar código" : clue.question ? "Comprobar respuesta" : "Marcar como descubierta"}{" "}
            
          </button>
        </form>
      )}
    </dialog>
  );
}
