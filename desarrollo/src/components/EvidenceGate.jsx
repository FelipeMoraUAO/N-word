import { useState } from "react";
import { config } from "../data/config";
export default function EvidenceGate({ onUnlock }) {
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  return <form className="evidence-gate" onSubmit={event => {
    event.preventDefault();
    if (answer.trim() !== config.evidenceAnswer) { setError("Esa no es la cantidad. Inténtalo de nuevo."); return; }
    setError(""); onUnlock();
  }}>
    <span className="eyebrow">UN RECUERDO PARA ABRIR LOS SECRETOS</span>
    <h3>Desbloquea las evidencias</h3>
    <label htmlFor="roses-answer">{config.evidenceQuestion}</label>
    <input id="roses-answer" type="number" min="0" step="1" required autoComplete="off" value={answer} onChange={event => setAnswer(event.target.value)} aria-describedby="roses-error" />
    <p id="roses-error" className="error" role="alert">{error}</p>
    <button className="primary" type="submit">Desbloquear evidencias</button>
  </form>;
}
