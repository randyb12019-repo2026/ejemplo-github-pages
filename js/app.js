const form = document.getElementById('contact-form');
const msg = document.getElementById('form-msg');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  msg.classList.remove('hidden');
  form.reset();
  setTimeout(() => msg.classList.add('hidden'), 4000);
});
