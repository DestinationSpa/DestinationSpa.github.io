// Carte des soins interactive de la maquette V2.
// Sans JavaScript, toutes les catégories s'affichent les unes sous les autres.
// Avec : une catégorie à la fois, recherche dans tous les soins, filtre par durée,
// et fiche détaillée dans une fenêtre (<dialog>).

const catalog = document.querySelector<HTMLElement>("[data-catalog]");

if (catalog) {
  catalog.classList.add("is-interactive");
  const search = catalog.querySelector<HTMLInputElement>("[data-search]")!;
  const catButtons = [...catalog.querySelectorAll<HTMLButtonElement>("[data-cat-button]")];
  const durationButtons = [...catalog.querySelectorAll<HTMLButtonElement>("[data-duration]")];
  const blocks = [...catalog.querySelectorAll<HTMLElement>("[data-cat]")];
  const count = catalog.querySelector<HTMLElement>("[data-count]")!;
  const empty = catalog.querySelector<HTMLElement>("[data-empty]")!;

  const state = {
    cat: catButtons[0]?.dataset.catButton ?? "",
    min: 0,
    max: 999,
    query: "",
  };

  const normalize = (text: string) =>
    text
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .trim();

  function render() {
    const searching = state.query.length > 0;
    catalog!.classList.toggle("is-searching", searching);
    let visible = 0;
    for (const block of blocks) {
      const inCat = searching || block.dataset.cat === state.cat;
      let blockVisible = 0;
      for (const card of block.querySelectorAll<HTMLElement>("[data-card]")) {
        const minutes = Number(card.dataset.min);
        const okDuration = state.min === 0 && state.max === 999 ? true : minutes >= state.min && minutes <= state.max;
        const okQuery = !searching || normalize(card.dataset.text!).includes(state.query);
        const show = inCat && okDuration && okQuery;
        card.hidden = !show;
        if (show) blockVisible++;
      }
      block.hidden = blockVisible === 0;
      visible += blockVisible;
    }
    for (const button of catButtons) {
      button.setAttribute("aria-pressed", String(!searching && button.dataset.catButton === state.cat));
    }
    count.textContent = searching ? `${visible} résultat${visible > 1 ? "s" : ""}` : "";
    empty.hidden = visible > 0;
  }

  for (const button of catButtons) {
    button.addEventListener("click", () => {
      state.cat = button.dataset.catButton!;
      state.query = "";
      search.value = "";
      render();
      if (window.matchMedia("(max-width: 900px)").matches) {
        catalog.querySelector(".catalog-main")!.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  for (const button of durationButtons) {
    button.addEventListener("click", () => {
      state.min = Number(button.dataset.min);
      state.max = Number(button.dataset.max);
      for (const b of durationButtons) b.setAttribute("aria-pressed", String(b === button));
      render();
    });
  }

  search.addEventListener("input", () => {
    state.query = normalize(search.value);
    render();
  });

  catalog.querySelector("[data-reset]")?.addEventListener("click", () => {
    state.query = "";
    search.value = "";
    durationButtons[0]?.click();
  });

  render();
}

// ------------------------------------------------------------ fiche détaillée

const dialog = document.querySelector<HTMLDialogElement>("[data-dialog]");
const dialogContent = dialog?.querySelector<HTMLElement>("[data-dialog-content]");

document.addEventListener("click", (event) => {
  const target = event.target as Element;
  const open = target.closest("[data-open-details]");
  if (open && dialog && dialogContent) {
    const template = open.closest("[data-card]")!.querySelector<HTMLTemplateElement>("template[data-details]")!;
    dialogContent.replaceChildren(template.content.cloneNode(true));
    dialog.showModal();
    return;
  }
  if (target.closest("[data-close]") || target === dialog) dialog?.close();
});

// ------------------------------------------------------------ barre du haut opaque après le hero

const topbar = document.querySelector<HTMLElement>("[data-topbar]");
if (topbar) {
  const onScroll = () => topbar.classList.toggle("is-solid", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}
