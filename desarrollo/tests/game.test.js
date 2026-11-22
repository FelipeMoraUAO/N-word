import test from "node:test";
import assert from "node:assert/strict";
import { clues } from "../src/data/clues.js";
import {
  normalize,
  isUnlocked as checkUnlocked,
  validateProgress,
  remainingUntil,
  isEvidenceAvailable,
} from "../src/lib/game.js";

const isUnlocked = (clue, solved, now) => checkUnlocked(clue, solved, now, false);

test("el modo de pruebas abre todas las evidencias sin resolverlas", () => {
  const now = new Date("2026-11-01T00:00:00-05:00").getTime();
  for (const clue of clues) assert.equal(checkUnlocked(clue, [], now), true);
  assert.deepEqual(validateProgress([]), []);
  assert.deepEqual(validateProgress(["estrella", "desconocido"], now), ["estrella"]);
});

test("las pistas se desbloquean en secuencia y no admiten progreso anticipado", () => {
  const now = new Date("2026-11-27T00:00:00-05:00").getTime();
  const solved = [];
  for (const clue of clues) {
    assert.equal(isUnlocked(clue, solved, now), true);
    for (const later of clues.slice(solved.length + 1))
      assert.equal(isUnlocked(later, solved, now), false);
    solved.push(clue.id);
  }
  assert.deepEqual(
    validateProgress(JSON.parse(JSON.stringify(solved)), now),
    solved,
  );
  assert.deepEqual(validateProgress(["desconocido"]), []);
  assert.deepEqual(validateProgress({ inicio: true }), []);
});
test("la primera pista espera hasta medianoche del 8 de noviembre en Colombia", () => {
  const release = new Date("2026-11-08T00:00:00-05:00").getTime();
  assert.equal(isUnlocked(clues[0], [], release - 1), false);
  assert.equal(isUnlocked(clues[0], [], release), true);
  assert.equal(isUnlocked(clues[0], [], release + 1), true);
  assert.equal(isUnlocked(clues[1], [], release), false);
});
test("cada pista respeta su fecha y las anteriores resueltas", () => {
  const days = [8, 13, 18, 23, 27];
  const solved = [];
  clues.forEach((clue, index) => {
    const date = `2026-11-${String(days[index]).padStart(2, "0")}T00:00:00-05:00`;
    assert.equal(clue.unlockAt, date);
    const timestamp = new Date(date).getTime();
    assert.equal(isUnlocked(clue, solved, timestamp - 1), false);
    assert.equal(isUnlocked(clue, solved, timestamp), true);
    if (index > 0) assert.equal(isUnlocked(clue, [], timestamp), false);
    solved.push(clue.id);
  });
});
test("acepta respuestas con espacios, mayúsculas y acentos", () => {
  assert.equal(normalize("  natalía "), "NATALIA");
  assert.equal(normalize(" libro "), "LIBRO");
});
test("cuenta regresiva exacta, sin valores negativos, con zona horaria explícita", () => {
  const target = "2027-06-15T00:00:00-05:00";
  const timestamp = new Date(target).getTime();
  assert.deepEqual(remainingUntil(target, timestamp - 90061000), {
    arrived: false,
    values: [1, 1, 1, 1],
  });
  assert.deepEqual(remainingUntil(target, timestamp), {
    arrived: true,
    values: [0, 0, 0, 0],
  });
  assert.deepEqual(remainingUntil(target, timestamp + 100000), {
    arrived: true,
    values: [0, 0, 0, 0],
  });
  assert.equal(remainingUntil("fecha incorrecta"), null);
});

 test("las evidencias conservan respuestas distintas y los demás códigos no cambian", () => {
  assert.equal(new Set(clues.map(clue => clue.code)).size, clues.length);
  for (const clue of clues.slice(1)) assert.match(clue.code, /^[A-F0-9]{6}$/);
});

test("la evidencia 1 respeta su fecha y normaliza la respuesta", () => {
 const release = Date.parse("2026-11-08T00:00:00-05:00");
 assert.equal(isEvidenceAvailable(clues[0], release - 1), false);
 assert.equal(isEvidenceAvailable(clues[0], release), true);
 assert.equal(isEvidenceAvailable(clues[1], release - 1), false);
 assert.equal(normalize("  YoU  "), normalize(clues[0].code));
 assert.notEqual(normalize("otra"), normalize(clues[0].code));
});

test("las evidencias 2 a 5 abren a medianoche de Bogotá", () => {
 for (const clue of clues.slice(1)) {
  const release = Date.parse(clue.unlockAt);
  assert.equal(isEvidenceAvailable(clue, release - 1), false);
  assert.equal(isEvidenceAvailable(clue, release), true);
 }
});
