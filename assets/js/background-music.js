// Reproductor independiente: permanece activo al abrir pistas y la invitacion.
const musicScript = document.currentScript;
const audio = new Audio(new URL(musicScript.dataset.track || '../audio/background-music.mp3?v=2', musicScript.src).href);
const initialVolume = Math.min(100, Math.max(0, Number(musicScript.dataset.volume ?? 15))) / 100;
audio.loop = true;
audio.volume = initialVolume;
audio.preload = 'metadata';
audio.autoplay = false;
audio.setAttribute('playsinline', '');
const controls = document.createElement('div');
controls.className = 'music-controls';
const volumeButton = document.createElement('button');
volumeButton.type = 'button';
volumeButton.textContent = 'Volumen';
volumeButton.setAttribute('aria-label', 'Ajustar volumen de la música');
volumeButton.setAttribute('aria-expanded', 'false');
volumeButton.setAttribute('aria-controls', 'music-volume-panel');
const panel = document.createElement('div');
panel.id = 'music-volume-panel';
panel.hidden = true;
const label = document.createElement('label');
label.htmlFor = 'music-volume';
label.textContent = 'Volumen de la música';
const slider = document.createElement('input');
slider.id = 'music-volume';
slider.type = 'range';
slider.min = '0';
slider.max = '100';
slider.step = '1';
slider.value = String(Math.round(initialVolume * 100));
slider.setAttribute('aria-valuetext', `${Math.round(initialVolume * 100)} por ciento`);
const output = document.createElement('output');
output.htmlFor = 'music-volume';
output.textContent = `${Math.round(initialVolume * 100)} %`;
const status = document.createElement('p');
status.setAttribute('role', 'status');
status.style.cssText = 'font:12px/1.5 system-ui,sans-serif;margin:8px 0 0;';
status.hidden = true;
panel.append(label, slider, output, status);
controls.append(panel, volumeButton);
const style = document.createElement('style');
style.textContent = `
.music-controls{position:fixed;right:max(12px,env(safe-area-inset-right));bottom:calc(12px + env(safe-area-inset-bottom));z-index:6;display:flex;align-items:center;max-width:calc(100vw - 24px);border:1px solid #dcb6c9;border-radius:24px;background:#fff7f0;color:#75304f;box-shadow:0 3px 16px #55334418;font:13px system-ui,sans-serif}
.music-controls button{min-height:44px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;padding:10px 12px;border-radius:24px}
.music-controls button+button{border-left:1px solid #ead2dc;border-top-left-radius:0;border-bottom-left-radius:0}
.music-controls button:focus-visible,.music-controls input:focus-visible{outline:3px solid #a83970;outline-offset:3px}
#music-volume-panel{position:absolute;right:0;bottom:calc(100% + 10px);width:min(270px,calc(100vw - 32px));padding:16px 18px;border:1px solid #dcb6c9;border-radius:14px;background:#fff7f0;box-shadow:0 5px 24px #55334420}
#music-volume-panel label{display:block;font:600 13px system-ui,sans-serif;margin:0 0 6px}
#music-volume-panel input{display:block;width:100%;height:44px;min-height:44px;margin:0;padding:0;accent-color:#a83970;cursor:pointer;touch-action:pan-y}
#music-volume-panel output{display:block;text-align:right;font:13px system-ui,sans-serif;font-variant-numeric:tabular-nums}
`;
document.head.append(style);
document.body.append(controls);
let audioContext;
let gainNode;
let volume = initialVolume;
let hasInteracted = false;
let pausedForTurntable = false;
function setPanel(open) {
  panel.hidden = !open;
  volumeButton.setAttribute('aria-expanded', String(open));
}
volumeButton.addEventListener('click', () => {
  const open = panel.hidden;
  setPanel(open);
  if (open) slider.focus();
});
slider.addEventListener('input', () => {
  volume = Number(slider.value) / 100;
  if (gainNode) gainNode.gain.setTargetAtTime(volume, audioContext.currentTime, 0.03);
  else audio.volume = volume;
  output.textContent = `${slider.value} %`;
  slider.setAttribute('aria-valuetext', `${slider.value} por ciento`);
});
document.addEventListener('pointerdown', (event) => {
  if (!controls.contains(event.target)) setPanel(false);
});
controls.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !panel.hidden) {
    setPanel(false);
    volumeButton.focus();
  }
});
function reportError(error) {
  status.hidden = false;
  status.textContent = error.name === 'NotAllowedError'
    ? 'Toca la página para permitir la música.'
    : 'No se pudo reproducir la música. Comprueba la conexión y vuelve a tocar la página.';
}
let playbackAnnounced = false;
function updateStarted() {
  if (!audio.paused && audio.readyState >= 2 && (!audioContext || audioContext.state === 'running')) {
    status.hidden = true;
    if (!playbackAnnounced) {
      playbackAnnounced = true;
      window.proyectoNMusicStartedAt = performance.now();
      window.dispatchEvent(new CustomEvent('proyecto-n:music-started'));
    }
  }
}
function play(interactive = false) {
  try {
    // Safari en iPhone ignora audio.volume: GainNode mantiene el volumen suave.
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (interactive && !audioContext && AudioContextClass) {
      audioContext = new AudioContextClass();
      audioContext.addEventListener('statechange', updateStarted);
      const source = audioContext.createMediaElementSource(audio);
      gainNode = audioContext.createGain();
      gainNode.gain.value = volume;
      source.connect(gainNode).connect(audioContext.destination);
      audio.volume = 1;
    }
    // Ambas operaciones deben comenzar dentro del mismo gesto del usuario.
    // Esperar resume() antes de play() puede perder la autorizacion en Safari.
    if (audioContext && audioContext.state !== 'running') {
      audioContext.resume().catch(reportError);
    }
    // No esperar a Web Audio: conserva el permiso del toque y permite reintentos.
    if (audio.paused) audio.play().then(updateStarted).catch(reportError);
    else updateStarted();
  }
  catch (error) { reportError(error); }
}
function beginExperience(event) {
  if (event?.target instanceof Element && event.target.closest('.birthday-turntable')) return;
  // El audio comienza sin esperar animaciones ni promesas, dentro del toque.
  play(true);
  hasInteracted = true;
}
document.addEventListener('click', beginExperience, { capture: true });
window.addEventListener('proyecto-n:request-music', beginExperience);
document.addEventListener('touchend', beginExperience, { passive: true, capture: true });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') beginExperience(event);
});
window.addEventListener('proyecto-n:pause-background-music', () => {
  pausedForTurntable = hasInteracted && !audio.paused;
  if (!audio.paused && gainNode && audioContext?.state === 'running') {
    const now = audioContext.currentTime;
    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.setValueAtTime(gainNode.gain.value, now);
    gainNode.gain.linearRampToValueAtTime(0, now + 1.4);
    window.setTimeout(() => {
      if (pausedForTurntable) audio.pause();
    }, 1450);
  } else if (!audio.paused) audio.pause();
});
window.addEventListener('proyecto-n:resume-background-music', () => {
  if (!pausedForTurntable) return;
  pausedForTurntable = false;
  if (!document.hidden) {
    if (gainNode && audioContext?.state === 'running') {
      gainNode.gain.cancelScheduledValues(audioContext.currentTime);
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    }
    play();
    if (gainNode && audioContext?.state === 'running') {
      const now = audioContext.currentTime;
      gainNode.gain.linearRampToValueAtTime(volume, now + 1.5);
    }
  }
});
document.addEventListener('visibilitychange', () => {
  if (hasInteracted && !pausedForTurntable && !document.hidden) play();
});
audio.addEventListener('error', () => {
  status.hidden = false;
  status.textContent = 'No se encontró la canción. Comprueba que el archivo de música de esta página está subido al hosting.';
});
audio.addEventListener('playing', updateStarted);
