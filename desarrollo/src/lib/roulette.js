export const rouletteOptions = [
  { label: "Ver la película que tú quieras 🎬", short: "Película 🎬", weight: 123 },
  { label: "Ver Miraculous contigo 🐞", short: "Miraculous 🐞", weight: 123 },
  { label: "Noche de skincare 🧴", short: "Skincare 🧴", weight: 123 },
  { label: "Calendario de Adviento 🎁", short: "Adviento 🎁", weight: 15 },
  { label: "Una impresión 3D que quieras 🖨️", short: "Impresión 3D 🖨️", weight: 123 },
  { label: "Una carta escrita para ti 💌", short: "Una carta 💌", weight: 123 },
  { label: "Ir por un helado que tú elijas 🍦", short: "Un helado 🍦", weight: 123 },
  { label: "Un ramo de flores 💐", short: "Flores 💐", weight: 123 },
  { label: "Un postre hecho o elegido para ti 🍰", short: "Un postre 🍰", weight: 123 },
  { label: "La palabra secreta 🔐", short: "El secreto 🔐", weight: 1 },
];
export function colombiaDay(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}
export function pickRouletteOption(random) {
  let ticket = random * 1000;
  return rouletteOptions.findIndex(option => (ticket -= option.weight) < 0);
}
export function redeemReward(rewards, id, date = new Date()) {
  return rewards.map(reward => reward.id === id && !reward.redeemedAt ? { ...reward, redeemedAt: date.toISOString() } : reward);
}
