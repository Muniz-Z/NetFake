const buttons = document.querySelectorAll('.faq-button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const content = button.nextElementSibling;
    const isOpen = content.classList.contains('open');

    // Fecha todos os conteúdos abertos
    document.querySelectorAll('.faq-content').forEach(c => c.classList.remove('open'));
    document.querySelectorAll('.faq-button').forEach(b => b.setAttribute('aria-expanded', 'false'));
    document.querySelectorAll('.plus-sign').forEach(s => s.textContent = '+');

    if (!isOpen) {
      content.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      button.querySelector('.plus-sign').textContent = '−';
    }
  });
});