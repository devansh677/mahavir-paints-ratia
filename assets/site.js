'use strict';
const filterGroup = document.querySelector('.filters');
if (filterGroup) {
  const categories = Array.from(document.querySelectorAll('[data-category]'));
  const buttons = Array.from(filterGroup.querySelectorAll('[data-filter]'));
  const status = document.getElementById('filter-status');
  filterGroup.hidden = false;
  function applyFilter(selected) {
    let shown = 0;
    for (const card of categories) {
      card.hidden = selected !== 'all' && card.dataset.category !== selected;
      if (!card.hidden) shown++;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === selected));
    }
    status.textContent = shown === 1 ? 'Showing 1 category' : 'Showing ' + shown + ' categories';
  }
  filterGroup.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (button) applyFilter(button.dataset.filter);
  });
  applyFilter('all');
}
