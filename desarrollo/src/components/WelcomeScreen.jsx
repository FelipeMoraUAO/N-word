import { useEffect } from "react";

export default function WelcomeScreen({ onEnter }) {
  useEffect(() => {
    document.body.classList.add("welcome-active");
    return () => document.body.classList.remove("welcome-active");
  }, []);
  function enter() {
    // Se solicita el audio dentro del mismo clic, antes de mostrar la portada.
    window.dispatchEvent(new Event("proyecto-n:request-music"));
    onEnter();
  }
  return (
    <main className="welcome-screen" onClick={enter}>
      <p className="handwritten welcome-prompt" role="button" tabIndex={0}
        aria-label="Toca la página para comenzar con música"
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            enter();
          }
        }}>Toca la página para comenzar ♡</p>
    </main>
  );
}
