document.addEventListener('DOMContentLoaded', () => {
  const ACTIVE = 'dropdown__list_active';

  // Закрыть все открытые списки, кроме current (если он передан)
  function closeAllExcept(current) {
    document.querySelectorAll('.' + ACTIVE).forEach(list => {
      if (list !== current) list.classList.remove(ACTIVE);
    });
  }

  // Инициализация всех dropdown на странице
  document.querySelectorAll('.dropdown').forEach(dropdown => {
    const valueEl = dropdown.querySelector('.dropdown__value');
    const listEl  = dropdown.querySelector('.dropdown__list');
    const links   = dropdown.querySelectorAll('.dropdown__link');

    // Показ/скрытие списка
    valueEl.addEventListener('click', () => {
      closeAllExcept(listEl);                // чтобы одновременно был открыт только один
      listEl.classList.toggle(ACTIVE);
    });

    // Выбор пункта
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();                  // запрещаем переход по ссылке
        valueEl.textContent = link.textContent.trim();
        listEl.classList.remove(ACTIVE);     // закрываем список
      });
    });
  });
});
