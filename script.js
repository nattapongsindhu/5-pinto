(() => {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const themeLabel = document.querySelector("[data-theme-label]");
  const themeIcon = document.querySelector("[data-theme-icon]");
  const themeKey = "5-pinto-theme";
  const groceryKey = "5-pinto-grocery-checklist";

  const readStorage = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  };

  const readTextStorage = (key) => {
    try { return localStorage.getItem(key); } catch { return null; }
  };

  const preferredDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

  const applyTheme = (theme, persist = true) => {
    const dark = theme === "dark";
    root.dataset.theme = dark ? "dark" : "light";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(dark));
      themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
    if (themeLabel) themeLabel.textContent = dark ? "Light mode" : "Dark mode";
    if (themeIcon) themeIcon.textContent = dark ? "☀" : "◐";
    if (persist) {
      try { localStorage.setItem(themeKey, dark ? "dark" : "light"); } catch { /* Storage is optional. */ }
    }
  };

  const storedTheme = readTextStorage(themeKey);
  applyTheme(storedTheme === "dark" || (storedTheme === null && preferredDark()) ? "dark" : "light", false);
  themeToggle?.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  const groceryItems = [...document.querySelectorAll("[data-grocery]")];
  const countElement = document.querySelector("[data-grocery-count]");
  const resetButton = document.querySelector("[data-reset]");

  const updateGroceryCount = () => {
    const checked = groceryItems.filter((item) => item.checked).length;
    if (countElement) countElement.textContent = checked + " / " + groceryItems.length + " checked";
  };

  const saveGroceries = () => {
    const state = Object.fromEntries(groceryItems.map((item) => [item.dataset.grocery, item.checked]));
    try { localStorage.setItem(groceryKey, JSON.stringify(state)); } catch { /* Storage is optional. */ }
    updateGroceryCount();
  };

  const savedGroceries = readStorage(groceryKey, {});
  groceryItems.forEach((item) => {
    item.checked = savedGroceries[item.dataset.grocery] === true;
    item.addEventListener("change", saveGroceries);
  });
  updateGroceryCount();

  resetButton?.addEventListener("click", () => {
    groceryItems.forEach((item) => { item.checked = false; });
    saveGroceries();
  });
})();

