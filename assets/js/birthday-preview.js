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
    if (roulette && !root.querySelector(".birthday-album")) {
      const album = document.createElement("section");
      album.className = "birthday-album";
      album.setAttribute("aria-labelledby", "birthday-album-title");
      album.innerHTML = '<div class="birthday-book-shell"><div class="birthday-book-inside"><div class="birthday-album-heading"><span class="eyebrow">RECUERDOS BONITOS</span><h2 id="birthday-album-title">Nuestro álbum <span aria-hidden="true">♡</span></h2><p>Un lugar para guardar fotos y las historias que vienen con ellas.</p><button class="birthday-album-close" type="button">Cerrar álbum</button></div><div class="birthday-memory-grid"></div><p class="birthday-album-error" role="alert" hidden></p></div><button class="birthday-album-cover" type="button" aria-label="Abrir álbum de recuerdos"><span class="birthday-album-cover-frame"><span class="birthday-album-cover-sparkle">✦</span><span class="eyebrow">RECUERDOS BONITOS</span><strong>Nuestro<br>álbum</strong><span class="birthday-album-cover-heart">♡</span><small>Para Natalia · 22 años</small></span></button></div>';
      roulette.parentNode.insertBefore(album, roulette);
      const bookCover = album.querySelector(".birthday-album-cover");
      const closeAlbum = album.querySelector(".birthday-album-close");
      bookCover.addEventListener("click", () => {
        album.classList.add("is-open");
        bookCover.tabIndex = -1;
      });
      closeAlbum.addEventListener("click", () => {
        album.classList.remove("is-open");
        bookCover.tabIndex = 0;
        bookCover.focus();
      });

      const key = "proyecto-n:v1:birthday-memories:v1";
      const grid = album.querySelector(".birthday-memory-grid");
      const error = album.querySelector(".birthday-album-error");
      let memories = [];
      try { memories = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
      const render = () => {
        grid.replaceChildren();
        memories.forEach((memory) => {
          const figure = document.createElement("figure");
          figure.className = "birthday-memory";
          const image = document.createElement("img");
          image.src = memory.image;
          image.alt = memory.caption || "Recuerdo";
          const caption = document.createElement("figcaption");
          caption.textContent = memory.caption || "Un recuerdo para guardar ♡";
          const remove = document.createElement("button");
          remove.type = "button";
          remove.className = "birthday-memory-remove";
          remove.setAttribute("aria-label", "Eliminar recuerdo");
          remove.textContent = "×";
          remove.addEventListener("click", () => {
            memories = memories.filter(item => item.id !== memory.id);
            persist();
          });
          figure.append(image, caption, remove);
          grid.append(figure);
        });
        const form = document.createElement("form");
        form.className = "birthday-memory-add";
        form.innerHTML = '<label class="birthday-memory-upload"><span aria-hidden="true">＋</span><b>Agrega una foto</b><small>Toca para elegirla</small><input type="file" accept="image/*" /></label><input class="birthday-memory-caption" placeholder="Escribe qué hace especial este recuerdo…" aria-label="Texto para la foto" /><button class="birthday-memory-save" type="submit" disabled>Guardar recuerdo ♡</button>';
        const fileInput = form.querySelector('input[type="file"]');
        const upload = form.querySelector(".birthday-memory-upload");
        const captionInput = form.querySelector(".birthday-memory-caption");
        const saveButton = form.querySelector(".birthday-memory-save");
        let imageData = "";
        fileInput.addEventListener("change", () => {
          const file = fileInput.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            const sourceImage = new Image();
            sourceImage.onload = () => {
              const scale = Math.min(1, 1400 / Math.max(sourceImage.width, sourceImage.height));
              const canvas = document.createElement("canvas");
              canvas.width = Math.round(sourceImage.width * scale);
              canvas.height = Math.round(sourceImage.height * scale);
              canvas.getContext("2d").drawImage(sourceImage, 0, 0, canvas.width, canvas.height);
              imageData = canvas.toDataURL("image/jpeg", 0.78);
              upload.classList.add("has-preview");
              const preview = document.createElement("img");
              preview.src = imageData;
              preview.alt = "Vista previa de la foto";
              upload.replaceChildren(preview, fileInput);
              saveButton.disabled = false;
            };
            sourceImage.src = String(reader.result);
          };
          reader.readAsDataURL(file);
        });
        form.addEventListener("submit", (event) => {
          event.preventDefault();
          if (!imageData) return;
          memories.push({ id: `${Date.now()}-${Math.random()}`, image: imageData, caption: captionInput.value.trim() });
          persist();
        });
        grid.append(form);
      };
      const persist = () => {
        try {
          localStorage.setItem(key, JSON.stringify(memories));
          error.hidden = true;
          render();
        } catch {
          error.textContent = "Esta foto es demasiado grande para guardarla. Prueba con una imagen más pequeña.";
          error.hidden = false;
        }
      };
      render();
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
