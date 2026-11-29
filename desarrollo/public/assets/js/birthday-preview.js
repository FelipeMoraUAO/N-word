(() => {
  const celebrate = () => {
    const root = document.getElementById("root");
    const hero = root?.querySelector(".hero");
    if (!hero) return false;

    document.body.classList.add("birthday-active");
    if (!document.body.querySelector(":scope > .birthday-page-decor")) {
      const pageDecor = document.createElement("div");
      pageDecor.className = "birthday-page-decor";
      pageDecor.setAttribute("aria-hidden", "true");
      const balloonPositions = [2, 7, 94, 98, 4, 96, 1, 91, 8, 97, 3, 93, 6, 95];
      balloonPositions.forEach((left, index) => {
        const balloon = document.createElement("span");
        balloon.className = `page-balloon balloon-${index % 9}`;
        balloon.style.left = `${left}%`;
        balloon.style.top = `${(index * 23 + 7) % 94}%`;
        balloon.style.setProperty("--size", `${34 + (index % 4) * 10}px`);
        balloon.style.setProperty("--float", `${index % 2 ? 12 : -13}px`);
        balloon.style.setProperty("--bob-delay", `${index * -0.7}s`);
        balloon.innerHTML = "<i></i>";
        pageDecor.append(balloon);
      });
      for (let index = 0; index < 22; index += 1) {
        const confetti = document.createElement("span");
        confetti.className = "page-confetti";
        confetti.style.left = `${(index * 47 + 9) % 100}%`;
        confetti.style.top = `${(index * 31 + 14) % 100}%`;
        confetti.style.setProperty("--confetti-delay", `${(index % 8) * -0.4}s`);
        pageDecor.append(confetti);
      }
      document.body.prepend(pageDecor);
    }
    hero.classList.add("birthday-hero");
    if (!hero.querySelector(".birthday-decor")) {
      const decor = document.createElement("div");
      decor.className = "birthday-decor";
      decor.setAttribute("aria-hidden", "true");
      decor.innerHTML = '<span class="birthday-balloon party-balloon-one"><i></i></span><span class="birthday-balloon party-balloon-two"><i></i></span><span class="birthday-balloon party-balloon-three"><i></i></span><span class="birthday-balloon party-balloon-four"><i></i></span><span class="birthday-balloon party-balloon-five"><i></i></span><span class="party-confetti confetti-one">✦</span><span class="party-confetti confetti-two">✧</span><span class="party-confetti confetti-three">✦</span><span class="party-confetti confetti-four">✧</span>';
      hero.prepend(decor);
    }
    if (!hero.querySelector(".birthday-number-wrap")) {
      const balloonWrap = document.createElement("div");
      balloonWrap.className = "birthday-number-wrap";
      balloonWrap.setAttribute("aria-hidden", "true");
      balloonWrap.innerHTML = '<img class="birthday-number-balloons" src="./assets/images/birthday-22-balloons-cutout.png" alt=""><span class="number-heart heart-one">♡</span><span class="number-heart heart-two">♥</span><span class="number-heart heart-three">♡</span><span class="number-heart heart-four">♥</span><span class="number-heart heart-five">♡</span>';
      hero.append(balloonWrap);
    }
    const eyebrow = hero.querySelector(".hero-eyebrow");
    const title = hero.querySelector("h1");
    const intro = hero.querySelector(":scope > p");
    const link = hero.querySelector(".hero-link");
    const handwritten = hero.querySelector(".hero-margin");
    const headerNote = root.querySelector(".header-note");

    if (eyebrow) eyebrow.textContent = "HOY ES TU DÍA";
    if (title) {
      title.classList.add("birthday-headline");
      title.innerHTML = '¡Feliz cumpleaños,<br><em>princesa<span class="title-heart" aria-hidden="true">♡</span></em><span class="birthday-name-inline">Natalia</span>';
    }
    if (intro) intro.innerHTML = "Natalia, hoy todo el brillo es tuyo.<br>Que este nuevo año te regale momentos inolvidables.";
    if (link) link.innerHTML = 'Tus sorpresas te esperan <span>↓</span>';
    if (handwritten) handwritten.textContent = "¡Felices 22! ♡";
    if (headerNote) headerNote.innerHTML = "<span></span> HOY CELEBRAMOS";

    const roulette = root.querySelector(".daily-roulette");
    if (roulette && !root.querySelector(".birthday-turntable")) {
      const player = document.createElement("section");
      player.className = "birthday-turntable";
      player.setAttribute("aria-label", "Reproductor de musica");
      player.innerHTML = '<div class="birthday-turntable-vinyl" aria-hidden="true"><span class="birthday-record-label"><span class="birthday-record-secret">?</span><img src="https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/39/9e/68/399e6848-7d05-0c93-87ff-fbf5c40109af/825646534272.jpg/600x600bf-60.jpg" alt=""></span></div><div class="birthday-turntable-card"><div class="birthday-turntable-mystery"><span class="eyebrow">UN DETALLE PARA TI</span><h2>Una canción<br>que elegí para ti</h2><p>Hay una sorpresa esperando play ♡</p><button class="birthday-record-toggle birthday-record-mystery-toggle" type="button" aria-label="Reproducir desde 3:09">&#9654;</button></div><img class="birthday-turntable-cover" src="https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/39/9e/68/399e6848-7d05-0c93-87ff-fbf5c40109af/825646534272.jpg/600x600bf-60.jpg" alt="Portada de Melendi con su guitarra" loading="lazy"><div class="birthday-turntable-copy"><span class="eyebrow">UNA CANCION PARA TI</span><h2>Tu Jard&iacute;n con Enanitos</h2><p class="birthday-track-artist">Melendi</p><div class="birthday-track-progress" role="progressbar" aria-label="Progreso de la cancion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div><div class="birthday-track-time"><span class="birthday-track-current">0:00</span><span class="birthday-track-duration">0:00</span></div><div class="birthday-track-actions"><button class="birthday-record-toggle" type="button" aria-label="Reproducir desde 3:09">&#9654;</button><button class="birthday-record-full" type="button">Escuchar completa</button></div></div></div>';
      roulette.parentNode.insertBefore(player, roulette);
      const recordAudio = new Audio("./assets/audio/tu-jardin-con-enanitos.mp3");
      recordAudio.preload = "metadata";
      recordAudio.loop = false;
      const recordButton = player.querySelector(".birthday-turntable-copy .birthday-record-toggle");
      const mysteryButton = player.querySelector(".birthday-record-mystery-toggle");
      const fullButton = player.querySelector(".birthday-record-full");
      const progress = player.querySelector(".birthday-track-progress");
      const currentTime = player.querySelector(".birthday-track-current");
      const duration = player.querySelector(".birthday-track-duration");
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      let recordContext = null;
      let recordGain = null;
      let pauseInProgress = false;
      let fadingAtEnd = false;
      const prepareRecordAudio = () => {
        if (!AudioContextClass || recordContext) return;
        recordContext = new AudioContextClass();
        const source = recordContext.createMediaElementSource(recordAudio);
        recordGain = recordContext.createGain();
        recordGain.gain.value = 0;
        source.connect(recordGain).connect(recordContext.destination);
        recordAudio.volume = 1;
      };
      const fadeRecordTo = (target, seconds) => {
        if (!recordGain || !recordContext) return Promise.resolve();
        const now = recordContext.currentTime;
        recordGain.gain.cancelScheduledValues(now);
        recordGain.gain.setValueAtTime(recordGain.gain.value, now);
        recordGain.gain.linearRampToValueAtTime(target, now + seconds);
        return new Promise(resolve => window.setTimeout(resolve, seconds * 1000));
      };
      const formatTime = (value) => {
        if (!Number.isFinite(value)) return "0:00";
        const seconds = Math.floor(value);
        return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
      };
      const updateProgress = () => {
        const percent = recordAudio.duration ? (recordAudio.currentTime / recordAudio.duration) * 100 : 0;
        progress.style.setProperty("--track-progress", `${percent}%`);
        progress.setAttribute("aria-valuenow", String(Math.round(percent)));
        currentTime.textContent = formatTime(recordAudio.currentTime);
        duration.textContent = formatTime(recordAudio.duration);
      };
      const revealSong = () => player.classList.add("has-revealed-song");
      const startPlayback = async (fromBeginning) => {
        if (pauseInProgress) return;
        if (recordAudio.paused) {
          window.dispatchEvent(new Event("proyecto-n:pause-background-music"));
          try {
            prepareRecordAudio();
            if (recordContext?.state !== "running") recordContext?.resume().catch(() => {});
            if (recordGain && recordContext) {
              const now = recordContext.currentTime;
              recordGain.gain.cancelScheduledValues(now);
              recordGain.gain.setValueAtTime(0, now);
            }
            recordAudio.currentTime = fromBeginning ? 0 : Math.min(189, Number.isFinite(recordAudio.duration) ? recordAudio.duration : 189);
            await recordAudio.play();
            fadeRecordTo(0.86, 3);
            revealSong();
            player.classList.add("is-playing");
            recordButton.innerHTML = "&#10074;&#10074;";
            recordButton.setAttribute("aria-label", "Pausar la cancion");
          } catch {
            recordButton.innerHTML = "&#9654;";
            window.dispatchEvent(new Event("proyecto-n:resume-background-music"));
          }
        } else if (fromBeginning) {
          revealSong();
          recordAudio.currentTime = 0;
        } else {
          pauseInProgress = true;
          recordButton.innerHTML = "&#9654;";
          recordButton.setAttribute("aria-label", "Reproducir Tu Jard&iacute;n con Enanitos");
          fadeRecordTo(0, 1.2).then(() => {
            recordAudio.pause();
            player.classList.remove("is-playing");
            pauseInProgress = false;
            window.dispatchEvent(new Event("proyecto-n:resume-background-music"));
          });
        }
      };
      recordButton.addEventListener("click", () => startPlayback(false));
      mysteryButton.addEventListener("click", () => startPlayback(false));
      fullButton.addEventListener("click", () => startPlayback(true));
      recordAudio.addEventListener("timeupdate", () => {
        updateProgress();
        if (!fadingAtEnd && Number.isFinite(recordAudio.duration) && recordAudio.duration - recordAudio.currentTime <= 1.3) {
          fadingAtEnd = true;
          fadeRecordTo(0, 1.2);
        }
      });
      recordAudio.addEventListener("loadedmetadata", updateProgress);
      recordAudio.addEventListener("ended", () => {
        fadingAtEnd = false;
        player.classList.remove("is-playing");
        recordButton.innerHTML = "&#9654;";
        recordButton.setAttribute("aria-label", "Reproducir Tu Jard&iacute;n con Enanitos");
        window.dispatchEvent(new Event("proyecto-n:resume-background-music"));
      });
    }
    root.querySelector(".countdown, .countdown-message")?.classList.add("birthday-countdown-hidden");
    document.title = "¡Feliz cumpleaños, Natalia! · Proyecto N";
    return true;
  };

  const celebrateWelcome = () => {
    const screen = document.querySelector("#root .welcome-screen");
    const prompt = screen?.querySelector(".welcome-prompt");
    if (!screen || !prompt) return;
    let title = screen.querySelector(".birthday-welcome-title");
    if (!title) {
      title = document.createElement("h1");
      title.className = "birthday-welcome-title";
      screen.insertBefore(title, prompt);
    }
    if (!title.dataset.crownedCopy) {
      title.dataset.crownedCopy = "true";
      title.innerHTML = '¡<span class="birthday-crowned-f"><img src="./assets/images/birthday-crown-cutout.png" alt="" aria-hidden="true">F</span>eliz cumpleaños,<br>princesa!';
    }
    const promptText = "Toca la página para comenzar ♡";
    if (prompt.textContent !== promptText) prompt.textContent = promptText;
    if (screen.dataset.transitionReady) return;
    screen.dataset.transitionReady = "true";
    let transitioning = false;
    let transitionComplete = false;
    const beginTransition = (event) => {
      if (transitionComplete) return;
      event?.preventDefault();
      event?.stopPropagation();
      event?.stopImmediatePropagation();
      if (transitioning) return;
      transitioning = true;
      window.dispatchEvent(new Event("proyecto-n:request-music"));
      const overlay = document.createElement("div");
      overlay.className = "birthday-transition";
      overlay.setAttribute("aria-hidden", "true");
      const flowerVector = '<svg viewBox="0 0 100 100"><g class="flower-petals"><ellipse cx="50" cy="24" rx="14" ry="23"/><ellipse cx="50" cy="24" rx="14" ry="23" transform="rotate(72 50 50)"/><ellipse cx="50" cy="24" rx="14" ry="23" transform="rotate(144 50 50)"/><ellipse cx="50" cy="24" rx="14" ry="23" transform="rotate(216 50 50)"/><ellipse cx="50" cy="24" rx="14" ry="23" transform="rotate(288 50 50)"/></g><circle cx="50" cy="50" r="14" class="flower-center"/></svg>';
      const fireworkVector = '<svg viewBox="0 0 100 100"><g class="firework-rays" stroke-linecap="round"><path d="M50 8v18M50 74v18M8 50h18M74 50h18M20 20l13 13M67 67l13 13M80 20 67 33M33 67 20 80"/><path d="m35 11 5 12m25 54 5 12M11 35l12 5m54 25 12 5M16 66l12-5m44-22 12-5M34 16l5 12m27 44 5 12"/></g><circle cx="50" cy="50" r="9" class="firework-core"/></svg>';
      const sparkleVector = '<svg viewBox="0 0 100 100"><path d="M50 2 61 39 98 50 61 61 50 98 39 61 2 50 39 39Z"/></svg>';
      overlay.innerHTML = `
        <span class="transition-flower flower-one">${flowerVector}</span><span class="transition-flower flower-two">${flowerVector}</span><span class="transition-flower flower-three">${flowerVector}</span><span class="transition-flower flower-four">${flowerVector}</span><span class="transition-flower flower-five">${flowerVector}</span><span class="transition-flower flower-six">${flowerVector}</span>
        <span class="transition-firework firework-one">${fireworkVector}</span><span class="transition-firework firework-two">${fireworkVector}</span><span class="transition-firework firework-three">${fireworkVector}</span>
        <span class="transition-sparkle sparkle-one">${sparkleVector}</span><span class="transition-sparkle sparkle-two">${sparkleVector}</span><span class="transition-sparkle sparkle-three">${sparkleVector}</span><span class="transition-sparkle sparkle-four">${sparkleVector}</span>
        <span class="transition-petal petal-one"></span><span class="transition-petal petal-two"></span><span class="transition-petal petal-three"></span><span class="transition-petal petal-four"></span><span class="transition-petal petal-five"></span><span class="transition-petal petal-six"></span><span class="transition-petal petal-seven"></span><span class="transition-petal petal-eight"></span>
        <span class="transition-center">¡Que empiece la celebración! <b>♡</b></span>`;
      for (let index = 0; index < 90; index += 1) {
        const balloon = document.createElement("span");
        balloon.className = `transition-balloon balloon-${index % 9}`;
        balloon.style.left = `${(index * 37 + 3) % 100}%`;
        balloon.style.setProperty("--duration", `${4.4 + (index % 5) * 0.2}s`);
        balloon.style.setProperty("--delay", `${(index % 30) * 0.055}s`);
        balloon.style.setProperty("--sway", `${((index * 13) % 90) - 45}px`);
        balloon.style.setProperty("--size", `${32 + (index % 5) * 8}px`);
        balloon.innerHTML = "<i></i>";
        overlay.append(balloon);
      }
      document.body.append(overlay);
      window.setTimeout(() => {
        transitionComplete = true;
        overlay.remove();
        screen.click();
      }, 6800);
    };
    screen.addEventListener("click", (event) => {
      if (!transitionComplete) beginTransition(event);
    }, true);
    screen.addEventListener("keydown", (event) => {
      if (!transitionComplete && (event.key === "Enter" || event.key === " ")) beginTransition(event);
    }, true);
  };

  const root = document.getElementById("root");
  if (!root) return;
  celebrateWelcome();
  if (celebrate()) return;
  const observer = new MutationObserver(() => {
    celebrateWelcome();
    if (celebrate()) observer.disconnect();
  });
  observer.observe(root, { childList: true, subtree: true });
})();
