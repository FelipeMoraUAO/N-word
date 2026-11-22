import { useEffect, useRef, useState } from "react";
import { config } from "../data/config";
import { colombiaDay, pickRouletteOption, rouletteOptions } from "../lib/roulette";
import Rewards from "./Rewards";

const storageKey = `${config.storageKey}:daily-roulette:v1`;
const rewardsKey = `${config.storageKey}:rewards:v1`;
function readSpin() {
  const value = JSON.parse(localStorage.getItem(storageKey) || "null");
  return value && typeof value.day === "string" && Number.isInteger(value.index) && value.index >= 0 && value.index < 10 ? value : null;
}

export default function DailyRoulette() {
  const [spin, setSpin] = useState(() => { try { return readSpin(); } catch { return null; } });
  const [day, setDay] = useState(colombiaDay);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [error, setError] = useState("");
  const [rewardVersion, setRewardVersion] = useState(0);
  const timer = useRef(null);
  useEffect(() => {
    const refresh = () => {
      setDay(colombiaDay());
      try { setSpin(readSpin()); } catch { setError("Permite guardar datos en este navegador para girar."); }
    };
    const interval = setInterval(refresh, 1000);
    window.addEventListener("storage", refresh);
    return () => { clearInterval(interval); clearTimeout(timer.current); window.removeEventListener("storage", refresh); };
  }, []);
  const used = spin?.day === day;
  async function turn() {
    if (spinning) return;
    if (navigator.locks) {
      await navigator.locks.request(storageKey, saveSpin);
    } else saveSpin();
  }
  function saveSpin() {
    try {
      const today = colombiaDay();
      const previous = readSpin();
      if (previous?.day === today) { setSpin(previous); setDay(today); return; }
      if (previous?.reward) {
        const saved = JSON.parse(localStorage.getItem(rewardsKey) || "[]");
        if (!saved.some(item => item.id === previous.reward.id)) {
          localStorage.setItem(rewardsKey, JSON.stringify([...saved, previous.reward]));
        }
      }
      const bytes = new Uint32Array(1);
      crypto.getRandomValues(bytes);
      const index = pickRouletteOption(bytes[0] / 4294967296);
      const reward = { id: crypto.randomUUID(), index, label: rouletteOptions[index].label, wonAt: new Date().toISOString(), redeemedAt: null };
      const next = { day: today, index, reward };
      localStorage.setItem(storageKey, JSON.stringify(next));
      setRewardVersion(value => value + 1);
      setError("");
      setSpinning(true);
      setSpin(next);
      setDay(today);
      setRotation(current => current + 1800 + ((360 - (index * 36 + 18) - current % 360 + 360) % 360));
      timer.current = setTimeout(() => setSpinning(false), 5200);
    } catch {
      setError("No se pudo guardar tu giro. Permite el almacenamiento del sitio e inténtalo de nuevo.");
    }
  }
  return <><section className="daily-roulette" aria-labelledby="roulette-title">
    <div className="roulette-copy">
      <span className="eyebrow">UN POQUITO DE SUERTE CADA DÍA</span>
      <h2 id="roulette-title">La ruleta de los secretos</h2>
      <p>Diez sorpresas. Un giro al día.</p>
      <p className="roulette-note" id="roulette-instructions">{spinning ? "La suerte está girando…" : used ? "Por hoy, la suerte ya eligió." : "Pulsa el botón GIRAR en el centro de la ruleta."}</p>
      <p className="roulette-reset">{used ? "Tu próximo giro: a medianoche, hora de Colombia." : "Un pequeño ritual, cada día."}</p>
      <div className="roulette-result" role="status" aria-live="polite">
        {spinning ? "Preparando tu sorpresa…" : spin?.reward ? <><span className="roulette-result-label">{used ? "TU SORPRESA DE HOY" : "TU ÚLTIMA SORPRESA"}</span><strong>{rouletteOptions[spin.index].label}</strong><p>Guardada en Recompensas, para cuando quieras.</p></> : used ? "Mañana te espera otra oportunidad." : "Hay algo bonito esperando por ti."}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
    <div className="roulette-frame">
      <span className="roulette-pointer" aria-hidden="true">▼</span>
      <div className={`roulette-wheel${spinning ? " is-spinning" : ""}`} style={{ transform: `rotate(${rotation}deg)` }} aria-hidden="true">
        {rouletteOptions.map((option, index) => <span key={option.label} className="roulette-label" style={{ transform: `rotate(${index * 36 + 18}deg)` }}><span>{option.short}</span></span>)}
      </div>
      <button type="button" className={`roulette-hub${spinning ? " is-spinning" : ""}`} onClick={turn} disabled={used || spinning} aria-label={spinning ? "Girando la ruleta" : used ? "Giro de hoy utilizado" : "Girar la ruleta"} aria-describedby="roulette-instructions"><span aria-hidden="true">{spinning ? "…" : used ? "✓" : "GIRAR"}</span></button>
      {!used && <span className="roulette-spin-hint" aria-hidden="true">TOCA AQUÍ</span>}
    </div>
    <details className="roulette-options"><summary>Descubre las 10 sorpresas</summary><ol>{rouletteOptions.map(option => <li key={option.label}>{option.label}</li>)}</ol><p>El calendario de Adviento es poco frecuente. La palabra secreta es la sorpresa más difícil de conseguir.</p></details>
  </section><Rewards storageKey={rewardsKey} spinKey={storageKey} version={rewardVersion} spinning={spinning} /></>;
}
