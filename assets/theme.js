document.documentElement.classList.remove('no-js');

document.addEventListener('DOMContentLoaded', () => {
  const stickyButton = document.querySelector('[data-sticky-atc]');
  const productSubmit = document.querySelector('.product-form__submit');

  if (stickyButton && productSubmit) {
    stickyButton.addEventListener('click', () => productSubmit.click());
  }

  document.querySelectorAll('.vote-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const button = form.querySelector('button');
      if (button) {
        button.textContent = 'Vote Saved';
        button.disabled = true;
      }
    });
  });
});
