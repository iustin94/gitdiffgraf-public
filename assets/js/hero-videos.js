const hero = document.getElementById("heroVideo");
const video = hero.querySelector("video");

let loadedTheme = null;

function themeOfThePage() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function loadTheThemeOfThePage() {
  const theme = themeOfThePage();
  if (theme === loadedTheme) return;
  loadedTheme = theme;

  video.poster = video.dataset[`${theme}Poster`];
  video.src = video.dataset[`${theme}Src`];
  video.play();
}

const themeToggles = new MutationObserver(loadTheThemeOfThePage);
themeToggles.observe(document.documentElement, { attributeFilter: ["class"] });
loadTheThemeOfThePage();
