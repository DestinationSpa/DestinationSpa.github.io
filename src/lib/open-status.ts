// Dans le navigateur : affiche si l'institut est ouvert en ce moment (heure de Paris)
// et met en valeur le jour actuel dans les tableaux d'horaires.
//
//   <span data-open-status={hoursJson}></span>   → « Ouvert · jusqu'à 19h00 »
//   <tr data-day="mardi">…</tr>                    → classe "is-today" le mardi

type Hours = Record<string, [string, string] | null>;

// Ordre de Date.getDay() : dimanche = 0.
const DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const toMinutes = (hour: string) => {
  const [h, m] = hour.split("h").map(Number);
  return h! * 60 + (m ?? 0);
};
const formatHour = (hour: string) => hour.replace(/^0/, "");

function parisNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: EN.indexOf(get("weekday")), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function openStatus(hours: Hours) {
  const now = parisNow();
  const today = hours[DAYS[now.day]!];
  if (today) {
    const [open, close] = today.map(toMinutes) as [number, number];
    if (now.minutes >= open && now.minutes < close) {
      const soon = close - now.minutes <= 45;
      return { open: true, text: soon ? `Ferme bientôt · ${formatHour(today[1])}` : `Ouvert · jusqu'à ${formatHour(today[1])}` };
    }
    if (now.minutes < open) return { open: false, text: `Fermé · ouvre à ${formatHour(today[0])}` };
  }
  for (let i = 1; i <= 7; i++) {
    const day = DAYS[(now.day + i) % 7]!;
    const next = hours[day];
    if (next) return { open: false, text: `Fermé · ouvre ${i === 1 ? "demain" : day} à ${formatHour(next[0])}` };
  }
  return { open: false, text: "Fermé" };
}

function update() {
  for (const el of document.querySelectorAll<HTMLElement>("[data-open-status]")) {
    const status = openStatus(JSON.parse(el.dataset.openStatus!));
    el.dataset.state = status.open ? "open" : "closed";
    el.textContent = status.text;
  }
  const today = DAYS[parisNow().day];
  for (const el of document.querySelectorAll<HTMLElement>("[data-day]")) {
    el.classList.toggle("is-today", el.dataset.day === today);
  }
}

update();
setInterval(update, 60_000);
