import { useEffect, useState } from "react";

function FlowerVector() {
  return <svg viewBox="0 0 100 100" aria-hidden="true">
    <g className="flower-petals">
      <ellipse cx="50" cy="24" rx="14" ry="23" />
      <ellipse cx="50" cy="24" rx="14" ry="23" transform="rotate(72 50 50)" />
      <ellipse cx="50" cy="24" rx="14" ry="23" transform="rotate(144 50 50)" />
      <ellipse cx="50" cy="24" rx="14" ry="23" transform="rotate(216 50 50)" />
      <ellipse cx="50" cy="24" rx="14" ry="23" transform="rotate(288 50 50)" />
    </g>
    <circle cx="50" cy="50" r="14" className="flower-center" />
  </svg>;
}

function FireworkVector() {
  return <svg viewBox="0 0 100 100" aria-hidden="true">
    <g className="firework-rays" strokeLinecap="round">
      <path d="M50 8v18M50 74v18M8 50h18M74 50h18M20 20l13 13M67 67l13 13M80 20 67 33M33 67 20 80" />
      <path d="m35 11 5 12m25 54 5 12M11 35l12 5m54 25 12 5M16 66l12-5m44-22 12-5M34 16l5 12m27 44 5 12" />
    </g>
    <circle cx="50" cy="50" r="9" className="firework-core" />
  </svg>;
}

function SparkleVector() {
  return <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2 61 39 98 50 61 61 50 98 39 61 2 50 39 39Z" /></svg>;
}

export default function WelcomeScreen({ onEnter, birthdayMode = false }) {
  const [celebrating, setCelebrating] = useState(false);
  useEffect(() => {
    document.body.classList.add("welcome-active");
    return () => document.body.classList.remove("welcome-active");
  }, []);
  function enter() {
    // Se solicita el audio dentro del mismo clic, antes de mostrar la portada.
    window.dispatchEvent(new Event("proyecto-n:request-music"));
    if (birthdayMode) {
      if (celebrating) return;
      setCelebrating(true);
      window.setTimeout(onEnter, 6800);
    } else {
      onEnter();
    }
  }
  return (
    <main className={`welcome-screen${birthdayMode && celebrating ? " is-celebrating" : ""}`} onClick={enter}>
      {birthdayMode && <h1 className="birthday-welcome-title">
        ¡<span className="birthday-crowned-f"><img src="./assets/images/birthday-crown-cutout.png" alt="" aria-hidden="true" />F</span>eliz cumpleaños,<br />princesa!
      </h1>}
      <p className="handwritten welcome-prompt" role="button" tabIndex={0}
        aria-label="Toca la página para comenzar con música"
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            enter();
          }
        }}>Toca la página para comenzar ♡</p>
      {birthdayMode && celebrating && <div className="birthday-transition" aria-hidden="true">
        <span className="transition-flower flower-one"><FlowerVector /></span>
        <span className="transition-flower flower-two"><FlowerVector /></span>
        <span className="transition-flower flower-three"><FlowerVector /></span>
        <span className="transition-flower flower-four"><FlowerVector /></span>
        <span className="transition-flower flower-five"><FlowerVector /></span>
        <span className="transition-flower flower-six"><FlowerVector /></span>
        <span className="transition-firework firework-one"><FireworkVector /></span>
        <span className="transition-firework firework-two"><FireworkVector /></span>
        <span className="transition-firework firework-three"><FireworkVector /></span>
        {Array.from({ length: 90 }, (_, index) => <span
          key={index}
          className={`transition-balloon balloon-${index % 9}`}
          style={{
            left: `${(index * 37 + 3) % 100}%`,
            "--duration": `${4.4 + (index % 5) * 0.2}s`,
            "--delay": `${(index % 30) * 0.055}s`,
            "--sway": `${((index * 13) % 90) - 45}px`,
            "--size": `${32 + (index % 5) * 8}px`,
          }}
        ><i /></span>)}
        <span className="transition-sparkle sparkle-one"><SparkleVector /></span>
        <span className="transition-sparkle sparkle-two"><SparkleVector /></span>
        <span className="transition-sparkle sparkle-three"><SparkleVector /></span>
        <span className="transition-sparkle sparkle-four"><SparkleVector /></span>
        <span className="transition-petal petal-one" />
        <span className="transition-petal petal-two" />
        <span className="transition-petal petal-three" />
        <span className="transition-petal petal-four" />
        <span className="transition-petal petal-five" />
        <span className="transition-petal petal-six" />
        <span className="transition-petal petal-seven" />
        <span className="transition-petal petal-eight" />
        <span className="transition-center">¡Que empiece la celebración! <b>♡</b></span>
      </div>}
    </main>
  );
}
