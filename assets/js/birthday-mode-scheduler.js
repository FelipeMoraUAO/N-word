(() => {
  const startMeta = document.querySelector('meta[name="birthday-start"]');
  const startsAt = Date.parse(startMeta?.content || "");
  if (!Number.isFinite(startsAt)) return;

  const previewOverride = document.querySelector('meta[name="birthday-preview"]')?.content === "true";
  if (previewOverride && Date.now() < startsAt) {
    window.setTimeout(() => window.location.reload(), startsAt - Date.now());
  }

  let activated = false;
  let timer;
  const activate = () => {
    if (activated || (!previewOverride && Date.now() < startsAt)) return;
    activated = true;

    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "./assets/css/birthday-preview.css?v=46";
    document.head.append(stylesheet);

    const preview = document.createElement("script");
    preview.src = "./assets/js/birthday-preview.js?v=45";
    document.body.append(preview);
  };

  const check = () => {
    window.clearTimeout(timer);
    if (previewOverride || Date.now() >= startsAt) {
      activate();
      return;
    }
    timer = window.setTimeout(check, Math.min(startsAt - Date.now(), 2_147_000_000));
  };

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") check();
  });
  window.addEventListener("pageshow", check);
  check();
})();
