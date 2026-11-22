import { useEffect, useRef, useState } from "react";
import { config } from "../data/config";
import { normalize } from "../lib/game";

function QuestionCode({ onClose }) {
  const dialog = useRef(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    const previous = document.activeElement;
    dialog.current.showModal();
    return () => previous?.focus();
  }, []);
  function submit(event) {
    event.preventDefault();
    if (normalize(code) !== normalize(config.invitationCode)) {
      setError("Ese no es el código. Inténtalo otra vez.");
      return;
    }
    try {
      sessionStorage.setItem(`${config.storageKey}:question-access`, "unlocked");
      window.location.assign("./sorpresa.html");
    } catch {
      setError("Permite el almacenamiento de este sitio en tu navegador para continuar.");
    }
  }
  return (
    <dialog ref={dialog} className="clue-modal" aria-labelledby="question-code-title"
      onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <button className="close-button" onClick={onClose} aria-label="Cerrar">×</button>
      <span className="eyebrow">EL ÚLTIMO CAPÍTULO</span>
      <span className="modal-symbol" aria-hidden="true">♡</span>
      <h2 id="question-code-title">Un código antes de entrar…</h2>
      <p>Hay una pregunta esperando por ti. Introduce el código especial para descubrirla.</p>
      <form onSubmit={submit}>
        <label htmlFor="question-code">Código especial</label>
        <input id="question-code" value={code} onChange={(event) => setCode(event.target.value)}
          required autoComplete="off" aria-describedby="question-error" />
        <p id="question-error" className="error" role="alert">{error}</p>
        <button className="primary" type="submit">Desbloquear pregunta</button>
      </form>
    </dialog>
  );
}

export default function SecretReveal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <section className="secret-section extra-surprise">
        <div className="secret-icon" aria-hidden="true">♡</div>
        <div>
          <span className="eyebrow">EL ÚLTIMO CAPÍTULO</span>
          <h2>Hay algo que quiero preguntarte…</h2>
          <p>Algunos secretos merecen esperar. ¿Te animas a adivinar el código de este sobre?</p>
        </div>
        <button className="primary extra-unlock" onClick={() => setOpen(true)}>Desbloquear pregunta</button>
      </section>
      {open && <QuestionCode onClose={() => setOpen(false)} />}
    </>
  );
}
