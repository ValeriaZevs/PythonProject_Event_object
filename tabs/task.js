document.addEventListener('DOMContentLoaded', () => {
  // Для каждого блока навигации с вкладками
  document.querySelectorAll('.tab__navigation').forEach(nav => {
    const tabs = Array.from(nav.querySelectorAll('.tab'));
    const contentsBox = nav.nextElementSibling; // по разметке сразу после навигации
    if (!contentsBox) return;

    const contents = Array.from(contentsBox.querySelectorAll('.tab__content'));

    nav.addEventListener('click', (e) => {
      const tab = e.target.closest('.tab');
      if (!tab || !nav.contains(tab)) return;

      const i = tabs.indexOf(tab); // индекс кликнутой вкладки

      // Переключаем активный таб
      tabs.forEach(t => t.classList.remove('tab_active'));
      tab.classList.add('tab_active');

      // Показываем соответствующее содержимое
      contents.forEach((c, idx) => {
        c.classList.toggle('tab__content_active', idx === i);
      });
    });
  });
});
