import { clues } from "../data/clues.js";
import { config } from "../data/config.js";
export const normalize = (value) =>
  String(value)
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();
export function isUnlocked(clue, solved, now = Date.now(), unlockAll = config.unlockAllEvidence) {
  if (unlockAll) return true;
  const dateReady = isEvidencePreview(now) || !clue.unlockAt || now >= new Date(clue.unlockAt).getTime();
  return dateReady && clue.requires.every((id) => solved.includes(id));
}
export function validateProgress(value, now = Date.now()) {
  const result = [];
  for (const clue of clues) {
    if (
      Array.isArray(value) &&
      value.includes(clue.id) &&
      isUnlocked(clue, result, now)
    )
      result.push(clue.id);
  }
  return result;
}
export function remainingUntil(date, now = Date.now()) {
  const target = new Date(date).getTime();
  if (!Number.isFinite(target)) return null;
  const seconds = Math.max(0, Math.floor((target - now) / 1000));
  return {
    arrived: target <= now,
    values: [
      Math.floor(seconds / 86400),
      Math.floor(seconds / 3600) % 24,
      Math.floor(seconds / 60) % 60,
      seconds % 60,
    ],
  };
}

export function isEvidencePreview(now = Date.now()) {
  const birthdayStart = new Date(config.birthday).getTime();
  return config.evidencePreview && Number.isFinite(birthdayStart) && now < birthdayStart;
}

// Medianoche en America/Bogota se expresa con el desplazamiento UTC-5.
export function isEvidenceAvailable(clue, now = Date.now()) {
  return isEvidencePreview(now) || (clue.id === "inicio" && config.firstEvidencePreview) || !clue.unlockAt || now >= new Date(clue.unlockAt).getTime();
}
