const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
  });
});

const discountForm = document.querySelector('.discount-calculator');

discountForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const priceInput = discountForm.querySelector('input[name="preco-lata"]');
  const errorMessage = discountForm.querySelector('[role="alert"]');
  const results = discountForm.querySelector('.discount-results');
  const price = Number(priceInput.value);

  if (!Number.isFinite(price) || price <= 0) {
    errorMessage.textContent = 'Informe um valor válido para a lata.';
    results.hidden = true;
    return;
  }

  const originalCents = Math.round(price * 100);
  const discountCents = Math.round(originalCents * 15 / 100);
  const finalCents = originalCents - discountCents;
  const formatCurrency = (cents) => new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(cents / 100);

  errorMessage.textContent = '';
  discountForm.querySelector('[data-result="original"]').textContent = formatCurrency(originalCents);
  discountForm.querySelector('[data-result="discount"]').textContent = formatCurrency(discountCents);
  discountForm.querySelector('[data-result="final"]').textContent = formatCurrency(finalCents);
  results.hidden = false;
});
