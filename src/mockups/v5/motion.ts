// V5 : menu mobile, horloge du tableau des départs, apparitions douces.
// Les animations sont désactivées si le visiteur a demandé à les réduire.

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------------------------------------------------------------- menu mobile
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
function setMenu(open: boolean) {
  if (!toggle || !menu) return;
  toggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
  menu.hidden = !open;
  if (open) menu.querySelector<HTMLElement>("[data-menu-close]")?.focus();
  else toggle.focus({ preventScroll: true });
}
toggle?.addEventListener("click", () => setMenu(true));
menu?.querySelector("[data-menu-close]")?.addEventListener("click", () => setMenu(false));
addEventListener("keydown", (e) => e.key === "Escape" && menu && !menu.hidden && setMenu(false));

// ---------------------------------------------------------------- horloge des départs
const clocks = document.querySelectorAll<HTMLElement>("[data-clock]");
if (clocks.length) {
  const format = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });
  const tick = () => clocks.forEach((c) => (c.textContent = format.format(new Date())));
  tick();
  setInterval(tick, 15_000);
}

// ---------------------------------------------------------------- apparitions
const revealed = document.querySelectorAll<HTMLElement>("[data-reveal]");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealed.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.1 },
  );
  revealed.forEach((el) => observer.observe(el));
}

// ---------------------------------------------------------------- onglets des destinations
// La destination en cours est amenée au centre de la bande d'onglets (utile sur mobile).
const currentTab = document.querySelector<HTMLElement>(".dest-tabs [aria-current]");
if (currentTab) {
  const strip = currentTab.parentElement!;
  const offset = currentTab.getBoundingClientRect().left - strip.getBoundingClientRect().left;
  strip.scrollLeft += offset - (strip.clientWidth - currentTab.offsetWidth) / 2;
}

export {};
