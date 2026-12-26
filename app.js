(() => {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  toggle.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
  const checks = [...document.querySelectorAll('#checklist input[type="checkbox"]')];
  const bar = document.getElementById('progressBar');
  const text = document.getElementById('progressText');
  const update = () => {
    const done = checks.filter(item => item.checked).length;
    bar.style.width = `${done / checks.length * 100}%`;
    text.textContent = `Выполнено: ${done} из ${checks.length}`;
  };
  checks.forEach(item => item.addEventListener('change', update));
})();