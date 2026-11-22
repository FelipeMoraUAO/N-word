import { useEffect, useRef, useState } from "react";
import { config } from "../data/config";
import { redeemReward } from "../lib/roulette";

const dateLabel = value => new Intl.DateTimeFormat("es-CO", { timeZone: "America/Bogota", dateStyle: "long", timeStyle: "short" }).format(new Date(value));

function createReceiptImage(reward) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 760;
  const context = canvas.getContext("2d");
  context.fillStyle = "#fffaf7";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#e6bdce";
  context.lineWidth = 3;
  context.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);
  context.textAlign = "center";
  context.fillStyle = "#a36e84";
  context.font = "600 24px Arial, sans-serif";
  context.fillText("COMPROBANTE DE CANJE", 600, 145);
  context.fillStyle = "#703c52";
  context.font = "48px Georgia, serif";
  context.fillText("¡Ahora te toca cumplir!", 600, 250);
  context.strokeStyle = "#ead8df";
  context.beginPath();
  context.moveTo(150, 300);
  context.lineTo(1050, 300);
  context.stroke();
  context.fillStyle = "#785b68";
  context.font = "28px Arial, sans-serif";
  context.fillText(`${config.name} canjeó esta recompensa:`, 600, 370);
  context.fillStyle = "#703c52";
  context.font = "40px Georgia, serif";
  context.fillText(reward.label, 600, 465, 1000);
  context.fillStyle = "#785b68";
  context.font = "23px Arial, sans-serif";
  context.fillText(dateLabel(reward.redeemedAt), 600, 555);
  context.fillStyle = "#a36e84";
  context.font = "22px Arial, sans-serif";
  context.fillText("Proyecto N · Con mucho cariño", 600, 650);
  return new Promise((resolve) => canvas.toBlob((blob) => {
    resolve(blob ? new File([blob], "comprobante-de-canje.png", { type: "image/png" }) : null);
  }, "image/png"));
}

function Receipt({ reward, onClose }) {
  const dialog = useRef(null);
  const [shareFile, setShareFile] = useState(null);
  useEffect(() => {
    const previous = document.activeElement;
    dialog.current.showModal();
    let active = true;
    createReceiptImage(reward).then((file) => { if (active) setShareFile(file); });
    return () => { active = false; previous?.focus(); };
  }, [reward]);
  async function claim() {
    const text = `Hola Andrés, canjeé «${reward.label}». Te envío el comprobante.`;
    if (shareFile && navigator.share && navigator.canShare?.({ files: [shareFile] })) {
      try {
        await navigator.share({ files: [shareFile], title: "Comprobante de canje", text });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    window.open(`https://wa.me/573176158834?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }
  return <dialog ref={dialog} className="clue-modal reward-receipt" aria-labelledby="receipt-title" onCancel={onClose}>
    <button className="close-button" aria-label="Cerrar" onClick={onClose}>×</button>
    <span className="eyebrow">COMPROBANTE DE CANJE</span>
    <div className="receipt-heart" aria-hidden="true">💌</div>
    <h2 id="receipt-title">¡Ahora te toca cumplir!</h2>
    <p><strong>{config.name}</strong> canjeó esta recompensa:</p>
    <div className="receipt-prize">{reward.label}</div>
    {reward.index === 9 && <p>La palabra secreta es: <strong>{config.invitationCode}</strong>. Úsala para desbloquear la pregunta final.</p>}
    <p><strong>¡Andrés, hazte cargo!</strong> Te toca cumplir esta recompensa con mucho cariño. ♡</p>
    <p>En móviles compatibles, comparte el comprobante como imagen: elige WhatsApp y luego el chat de Andrés. Si no, se abrirá WhatsApp con el mensaje listo.</p>
    <button className="primary receipt-whatsapp" type="button" onClick={claim}>Reclamar</button>
    <button className="primary" onClick={onClose}>Cerrar comprobante</button>
  </dialog>;
}

export default function Rewards({ storageKey, spinKey, version, spinning }) {
  const [rewards, setRewards] = useState([]);
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState("");
  function load() {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(saved)) throw new Error("Invalid rewards");
    const latest = JSON.parse(localStorage.getItem(spinKey) || "null")?.reward;
    return latest && !saved.some(item => item.id === latest.id) ? [...saved, latest] : saved;
  }
  useEffect(() => {
    const refresh = () => { try { setRewards(load()); } catch { setError("No se pudieron leer tus recompensas. Revisa el almacenamiento del navegador."); } };
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [version, storageKey, spinKey]);
  async function redeem(id) {
    const save = () => {
      const next = redeemReward(load(), id);
      const reward = next.find(item => item.id === id);
      if (!reward) return;
      localStorage.setItem(storageKey, JSON.stringify(next));
      setRewards(next);
      setReceipt(reward);
      setError("");
    };
    try {
      if (navigator.locks) await navigator.locks.request(spinKey, save);
      else save();
    } catch { setError("No se pudo guardar el canje. Tu premio sigue disponible; inténtalo de nuevo."); }
  }
  const available = rewards.filter(item => !item.redeemedAt);
  const redeemed = rewards.filter(item => item.redeemedAt);
  const row = (reward, history) => <li key={reward.id}>
    <div><strong>{reward.label}</strong><small>{history ? "Canjeado" : "Obtenido"} el {dateLabel(history ? reward.redeemedAt : reward.wonAt)}</small></div>
    <button className={history ? "reward-view" : "primary"} disabled={!history && spinning} onClick={() => history ? setReceipt(reward) : redeem(reward.id)}>{history ? "Ver comprobante" : "Canjear"}</button>
  </li>;
  return <section className="rewards-section" aria-labelledby="rewards-title">
    <span className="eyebrow">PEQUEÑAS PROMESAS PARA TI</span>
    <h2 id="rewards-title">Recompensas</h2>
    <p>Pequeños planes, para cuando tú quieras.</p>
    <p className="roulette-note">Después de canjear, envíame una captura del comprobante para reclamar tu premio.</p>
    <h3>Por disfrutar ({spinning ? "…" : available.length})</h3>
    {spinning ? <p>Tu nueva recompensa está por revelarse…</p> : available.length ? <ul className="rewards-list">{available.map(reward => row(reward, false))}</ul> : <p className="rewards-empty">Aquí te esperan tus próximos premios. Prueba tu suerte en la ruleta. ♡</p>}
    {redeemed.length > 0 && <details className="rewards-history"><summary>Premios canjeados ({redeemed.length})</summary><ul className="rewards-list">{redeemed.map(reward => row(reward, true))}</ul></details>}
    <p className="rewards-storage-note">Guardados en este navegador. Un canje por premio.</p>
    {error && <p className="error" role="alert">{error}</p>}
    {receipt && <Receipt reward={receipt} onClose={() => setReceipt(null)} />}
  </section>;
}
