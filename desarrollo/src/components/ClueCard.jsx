import { isEvidenceAvailable } from "../lib/game";
export default function ClueCard({ clue, index, unlocked, solved, onOpen }) {
  const unlockLabel = !isEvidenceAvailable(clue) && clue.unlockAt
    ? `Disponible el ${new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Bogota" }).format(new Date(clue.unlockAt))}`
    : clue.requires?.length
      ? "Descubre la pista anterior para desbloquear"
      : "Responde la pregunta para desbloquear";
  return (
    <button
      className={`clue-card ${clue.type} ${unlocked ? "unlocked" : "locked"} ${solved ? "solved" : ""}`}
      disabled={!unlocked}
      onClick={() => onOpen(clue)}
      aria-label={`${clue.title}: ${solved ? "descubierta" : unlocked ? "abrir pista" : "bloqueada"}`}
    >
      <span className="tape" aria-hidden="true" />
      <span className="card-number">EVIDENCIA 0{index + 1}</span>
      {clue.image && (
        <div className="photo evidence-image">
          <img src={clue.image} alt={`Ilustración rosada de la evidencia ${index + 1}`}
            width="1200" height="900" loading="lazy" decoding="async" />
        </div>
      )}
      {!clue.image && clue.type === "polaroid" && (
        <div className="photo flower-photo" aria-hidden="true">
          <span>✿</span>
          <small>un pequeño comienzo</small>
        </div>
      )}
      {!clue.image && clue.type === "note" && (
        <div className="handwritten note-art" aria-hidden="true">
          Las cosas bonitas
          <br />
          también esconden
          <br />
          <em>secretos.</em>
          <span>♡</span>
        </div>
      )}
      {!clue.image && clue.type === "postcard" && (
        <div className="photo landscape" aria-hidden="true">
          <span>☀</span>
          <i />
          <small>algún lugar, contigo</small>
        </div>
      )}
      {!clue.image && clue.type === "envelope" && (
        <div className="envelope-art" aria-hidden="true">
          <span>♥</span>
        </div>
      )}
      {!clue.image && clue.type === "symbol" && (
        <div className="symbol-art" aria-hidden="true">
          ✧<span>✶</span>✧
        </div>
      )}
      <span className="card-title">{clue.title}</span>
      {solved && <span className="card-description">{clue.description}</span>}
      <span className="card-status">
        {solved
          ? "✓ Descubierta"
          : unlocked
            ? "Explorar pista"
            : unlockLabel}
      </span>
    </button>
  );
}
