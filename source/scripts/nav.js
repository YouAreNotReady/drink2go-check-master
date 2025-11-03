const navEl = document.querySelector('.cite-navigation');
const toggleButton = document.querySelector('.js-toggle-button');

toggleButton.addEventListener('click', () => {
  toggleButton.classList.toggle('main-header__toggle--is-opened');
  navEl.classList.toggle('cite-navigation--is-hidden');
});
