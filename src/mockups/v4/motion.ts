// V4 : en-tête au défilement, menu mobile, apparitions douces, léger parallaxe,
// et repère « itinéraire » de la page d'accueil. Tout est désactivé si le visiteur
// a demandé à réduire les animations.

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------------------------------------------------------------- en-tête
const header = document.querySelector<HTMLElement>("[data-header]");
const onScroll = () => header?.classList.toggle("is-scrolled", scrollY > 40);
onScroll();
addEventListener("scroll", onScroll, { passive: true });

// ---------------------------------------------------------------- menu mobile
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
function setMenu(open: boolean) {
  if (!toggle || !menu) return;
  toggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
  if (open) {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add("is-open"));
  } else {
    menu.classList.remove("is-open");
    setTimeout(() => (menu.hidden = !menu.classList.contains("is-open") || menu.hidden), 500);
  }
}
toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
menu?.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("a")) setMenu(false);
});
addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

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
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  revealed.forEach((el) => observer.observe(el));
}

// ---------------------------------------------------------------- parallaxe (très léger)
const parallax = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
if (!reduceMotion && parallax.length) {
  let ticking = false;
  const update = () => {
    ticking = false;
    for (const el of parallax) {
      const rect = el.parentElement!.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) continue;
      const progress = (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight;
      el.style.setProperty("--shift", `${(progress * Number(el.dataset.parallax || 40)).toFixed(1)}px`);
    }
  };
  update();
  addEventListener(
    "scroll",
    () => {
      if (!ticking) requestAnimationFrame(update);
      ticking = true;
    },
    { passive: true },
  );
}

// ---------------------------------------------------------------- itinéraire de l'accueil
const steps = [...document.querySelectorAll<HTMLAnchorElement>("[data-itinerary] a")];
if (steps.length) {
  const sections = steps.map((a) => document.querySelector<HTMLElement>(a.hash)).filter((s) => s !== null);
  const rail = document.querySelector<HTMLElement>("[data-itinerary]")!;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const index = sections.indexOf(entry.target as HTMLElement);
        steps.forEach((a, i) => {
          a.toggleAttribute("aria-current", i === index);
          a.classList.toggle("is-past", i < index);
        });
        rail.classList.toggle("on-dark", index === 0);
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => observer.observe(s));
}
