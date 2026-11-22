import { useEffect, useRef, useState } from "react";
import { config } from "../data/config";
import { normalize } from "../lib/game";
import EscapingNo from "./EscapingNo";

export default function InvitationPreview({ onClose, initiallyUnlocked = false, inline = false }) {
  const dialog = useRef(null);
  const [code, setCode] = useState("");
  const [unlocked, setUnlocked] = useState(initiallyUnlocked);
  const [error, setError] = useState("");
  const [accepted, setAccepted] = useState(false);
  useEffect(() => {
    if (inline) return;
    const previous = document.activeElement;
    dialog.current.showModal();
    return () => previous?.focus();
  }, [inline]);
  function submit(event) {
    event.preventDefault();
    if (normalize(code) !== normalize(config.invitationCode)) {
      setError("Ese código aún no abre la invitación. Inténtalo otra vez.");
      return;
    }
    setError("");
    setUnlocked(true);
  }
  const Container = inline ? "section" : "dialog";
  return (
    <Container ref={inline ? undefined : dialog} className={inline ? "invitation-preview invitation-inline" : "clue-modal invitation-preview"} aria-labelledby="invitation-title"
      onCancel={inline ? undefined : onClose} onClick={inline ? undefined : (event) => { if (event.target === event.currentTarget) onClose(); }}>
      {!inline && <button className="close-button" onClick={onClose} aria-label="Cerrar invitación">×</button>}
      <span className="eyebrow">UNA SORPRESA SOLO PARA TI</span>
      <h2 id="invitation-title">{unlocked ? "Tu invitación, Natalia ♡" : "Hay algo más para ti…"}</h2>
      <p className="preview-intro">{unlocked ? "Un detalle aparte, preparado con mucho cariño." : "Puedes verla un poquito, pero su secreto espera un código especial."}</p>
      <div className={`invitation-artwork ${unlocked ? "is-revealed" : "is-sealed"}`}>
        <div className="invitation-artwork-inner" aria-hidden={!unlocked}>
          {config.invitationImage ? (
            <img src={config.invitationImage} alt={unlocked ? "Invitación especial para Natalia" : ""} />
          ) : (
            <div className="invitation-placeholder">
              <span className="placeholder-flower" aria-hidden="true">✿</span>
              <span className="eyebrow">CON MUCHO CARIÑO</span>
              <p className="handwritten">Una invitación<br />muy especial</p>
              <span className="placeholder-name">Para Natalia</span>
              <span className="placeholder-heart" aria-hidden="true">♡</span>
            </div>
          )}
        </div>
        {!unlocked && <div className="invitation-seal"><span aria-hidden="true">♡</span><b>Por ahora, es un secreto</b></div>}
      </div>
      {unlocked ? (
        <div className="invitation-unlocked" role="status">
          <p>♡ Invitación desbloqueada</p>
          {!config.invitationImage && <p className="hint">Pronto encontrarás aquí tu invitación.</p>}
          {accepted ? (
            <div className="invitation-accepted">
              <span className="celebration" aria-hidden="true">♡ ✧ ♡</span>
              <h3>¡Es una cita! ♡</h3>
              <p>{config.celebration}</p>
            </div>
          ) : (
            <>
              <p className="invitation-answer-prompt">¿Aceptas la invitación?</p>
              <div className="invitation-answers" role="group" aria-label="Respuesta a la invitación final">
                <button className="primary" onClick={() => setAccepted(true)}>Sí</button>
                <EscapingNo />
              </div>
            </>
          )}
        </div>
      ) : (
        <form onSubmit={submit}>
          <label htmlFor="invitation-code">Código de la invitación</label>
          <input id="invitation-code" value={code} onChange={(event) => setCode(event.target.value)}
            required autoComplete="off" placeholder="Escribe tu código especial" aria-describedby="invitation-error" />
          <p id="invitation-error" className="error" role="alert">{error}</p>
          <button className="primary" type="submit">Revelar invitación ♡</button>
        </form>
      )}
    </Container>
  );
}
