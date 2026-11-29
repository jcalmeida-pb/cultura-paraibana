"use strict";

const searchInput = document.querySelector("#culture-search");
const clearSearchButton = document.querySelector(".clear-search");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const cultureCards = [...document.querySelectorAll(".culture-card")];
const resultStatus = document.querySelector("#results-status");
const emptyState = document.querySelector("#empty-state");
const searchForm = document.querySelector(".search-form");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
let activeFilter = "all";

function updateResults() {
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  let visibleCount = 0;

  cultureCards.forEach((card) => {
    const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchableText = `${card.textContent} ${card.dataset.search}`.toLocaleLowerCase("pt-BR");
    const matchesQuery = query === "" || searchableText.includes(query);
    const isVisible = matchesFilter && matchesQuery;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount !== 0;
  resultStatus.textContent = query || activeFilter !== "all"
    ? `${visibleCount} ${visibleCount === 1 ? "expressão encontrada" : "expressões encontradas"}.`
    : `${visibleCount} expressões culturais.`;
  clearSearchButton.hidden = query.length === 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    updateResults();
  });
});

searchInput.addEventListener("input", updateResults);
clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  searchInput.focus();
  updateResults();
});
searchForm.addEventListener("submit", (event) => event.preventDefault());

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});
primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
    menuToggle.focus();
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
updateResults();
