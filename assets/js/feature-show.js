const show = document.getElementById("featureShow");
const track = show.querySelector(".feature-show-track");
const cards = [...track.querySelectorAll("figure")];
const clips = cards.map(card => card.querySelector("video.feature-clip"));
const dots = show.querySelector(".feature-show-dots");

function shownIndex() {
  return Math.round(track.scrollLeft / track.clientWidth);
}

function showTheCard(index) {
  const lastIndex = cards.length - 1;
  const wrapped = index < 0 ? lastIndex : index > lastIndex ? 0 : index;
  track.scrollTo({ left: wrapped * track.clientWidth, behavior: "smooth" });
}

function markTheShownDot() {
  const shown = shownIndex();
  [...dots.children].forEach((dot, index) => dot.classList.toggle("shown", index === shown));
}

function themeOfThePage() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

let postersTheme = null;

function showThePostersOfTheTheme() {
  const theme = themeOfThePage();
  if (theme === postersTheme) return;
  postersTheme = theme;
  for (const clip of clips) {
    clip.poster = clip.dataset[`${theme}Poster`];
    clip.removeAttribute("src");
    clip.load();
  }
  playTheShownClip();
}

function playTheShownClip() {
  const theme = themeOfThePage();
  const shown = clips[shownIndex()];
  for (const clip of clips) {
    const isShown = clip === shown;
    if (!isShown) { clip.pause(); continue; }
    const source = clip.dataset[`${theme}Src`];
    const isLoaded = clip.getAttribute("src") === source;
    if (!isLoaded) clip.src = source;
    clip.currentTime = 0;
    clip.play();
  }
}

cards.forEach((card, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Feature ${index + 1}: ${card.querySelector("h3").textContent}`);
  dot.addEventListener("click", () => showTheCard(index));
  dots.append(dot);
});

show.querySelector(".feature-show-previous").addEventListener("click", () => showTheCard(shownIndex() - 1));
show.querySelector(".feature-show-next").addEventListener("click", () => showTheCard(shownIndex() + 1));
track.addEventListener("scroll", markTheShownDot);
track.addEventListener("scrollend", playTheShownClip);
const themeToggles = new MutationObserver(showThePostersOfTheTheme);
themeToggles.observe(document.documentElement, { attributeFilter: ["class"] });
markTheShownDot();
showThePostersOfTheTheme();
