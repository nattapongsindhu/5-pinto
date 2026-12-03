(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('[data-theme-toggle]');
  const themeKey = '5-pinto-theme';

  themeButton?.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    localStorage.setItem(themeKey, nextTheme);
  });

  const rows = [...document.querySelectorAll('[data-day]')];
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const visibleCount = document.querySelector('#visible-count');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('selected', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      let visible = 0;
      rows.forEach((row) => {
        const match = filter === 'all' || row.dataset.day === filter;
        row.hidden = !match;
        if (match) visible += 1;
      });
      visibleCount.textContent = `${visible} ${visible === 1 ? 'day' : 'days'}`;
    });
  });

  const groceryItems = [...document.querySelectorAll('[data-grocery]')];
  const groceryKey = '5-pinto-grocery';
  const groceryCount = document.querySelector('#grocery-count');

  const updateGrocery = () => {
    const checked = groceryItems.filter((item) => item.checked).length;
    groceryCount.textContent = `${checked} / ${groceryItems.length}`;
    localStorage.setItem(groceryKey, JSON.stringify(groceryItems.filter((item) => item.checked).map((item) => item.dataset.grocery)));
  };

  try {
    const saved = JSON.parse(localStorage.getItem(groceryKey) || '[]');
    groceryItems.forEach((item) => { item.checked = saved.includes(item.dataset.grocery); });
  } catch {
    localStorage.removeItem(groceryKey);
  }
  groceryItems.forEach((item) => item.addEventListener('change', updateGrocery));
  document.querySelector('[data-reset]')?.addEventListener('click', () => {
    groceryItems.forEach((item) => { item.checked = false; });
    updateGrocery();
  });
  updateGrocery();
})();
