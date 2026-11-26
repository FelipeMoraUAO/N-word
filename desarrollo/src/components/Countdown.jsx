import { useEffect, useState } from "react";
import { config } from "../data/config";
import { remainingUntil } from "../lib/game";
export default function Countdown({ birthdayPreview = false }) {
  const [remaining, setRemaining] = useState(() =>
    remainingUntil(config.birthday),
  );
  useEffect(() => {
    if (birthdayPreview) return undefined;
    const timer = setInterval(
      () => setRemaining(remainingUntil(config.birthday)),
      1000,
    );
    return () => clearInterval(timer);
  }, [birthdayPreview]);
  if (birthdayPreview)
    return (
      <section className="countdown birthday-countdown-zero" aria-label="Cuenta regresiva al cumpleaños: cero">
        <span className="countdown-label">
          FALTA MUY POQUITO
          <br />
          <b>para tu día especial</b>
        </span>
        <div className="clock">
          {["DÍAS", "HORAS", "MIN", "SEG"].map((unit) => (
            <div key={unit}>
              <strong>00</strong>
              <span>{unit}</span>
            </div>
          ))}
        </div>
        <span className="tiny-star" aria-hidden="true">✧</span>
      </section>
    );
  if (remaining?.arrived)
    return (
      <p className="countdown-message">
        🎀 ¡Feliz cumpleaños, {config.name}! Hoy el misterio eres tú.
      </p>
    );
  if (!remaining)
    return (
      <p className="countdown-message">
        Revisa la fecha del cumpleaños en la configuración.
      </p>
    );
  return (
    <section className="countdown" aria-label="Cuenta regresiva al cumpleaños">
      <span className="countdown-label">
        FALTA MUY POQUITO
        <br />
        <b>para tu día especial</b>
      </span>
      <div className="clock">
        {remaining.values.map((value, i) => (
          <div key={i}>
            <strong>{String(value).padStart(2, "0")}</strong>
            <span>{["DÍAS", "HORAS", "MIN", "SEG"][i]}</span>
          </div>
        ))}
      </div>
      <span className="tiny-star" aria-hidden="true">
        ✧
      </span>
    </section>
  );
}
