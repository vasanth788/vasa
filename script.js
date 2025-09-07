

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const contactList = document.getElementById('contactList');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (name && phone) {
      const li = document.createElement('li');
      li.textContent = ${name} - ${phone};
      contactList.appendChild(li);

      nameInput.value = '';
      phoneInput.value = '';
    }
  });
});