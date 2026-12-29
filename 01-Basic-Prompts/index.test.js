import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';

const pagePath = resolve(import.meta.dirname, 'index.html');
const scriptPath = resolve(import.meta.dirname, 'script.js');
const pageHtml = readFileSync(pagePath, 'utf8');
const pageScript = readFileSync(scriptPath, 'utf8');

describe('landing page structure and menu behavior', () => {
  let dom;

  beforeEach(() => {
    dom = new JSDOM(pageHtml, { runScripts: 'outside-only' });
    dom.window.eval(pageScript);
  });

  // Protege a seção inicial usada pelo link da marca.
  it('renders the hero section and its in-page navigation target', () => {
    const { document } = dom.window;

    expect(document.querySelector('section.hero#inicio')).not.toBeNull();
    expect(document.querySelector('.brand').getAttribute('href')).toBe('#inicio');
  });

  // Evita links internos que apontem para IDs inexistentes.
  it('provides targets for every in-page link', () => {
    const { document } = dom.window;
    const links = [...document.querySelectorAll('a[href^="#"]')];

    expect(links.length).toBeGreaterThan(0);
    expect(links.every((link) => document.getElementById(link.hash.slice(1)))).toBe(true);
  });

  // Confirma abertura do menu e atualização dos atributos acessíveis.
  it('opens the mobile menu and updates its accessibility state', () => {
    const { document, MouseEvent } = dom.window;
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');

    toggle.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(nav.classList.contains('is-open')).toBe(true);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(toggle.getAttribute('aria-label')).toBe('Fechar menu');
  });

  // Confirma que escolher um destino fecha o menu móvel.
  it('closes the mobile menu after a navigation link is clicked', () => {
    const { document, MouseEvent } = dom.window;
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');

    toggle.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    nav.querySelector('a').dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(nav.classList.contains('is-open')).toBe(false);
     expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.getAttribute('aria-label')).toBe('Abrir menu');
  });

  // Protege o cálculo do preço original, desconto e total em moeda brasileira.
  it('shows a 15 percent discount calculator for a can', () => {
    const { document, MouseEvent } = dom.window;
    const section = document.querySelector('#desconto');

    expect(section).not.toBeNull();
    expect(section.querySelector('input[name="preco-lata"]')).not.toBeNull();
    expect(section.textContent).toContain('15%');

    const priceInput = section.querySelector('input[name="preco-lata"]');
    priceInput.value = '5.00';
    section.querySelector('button[type="submit"]').dispatchEvent(
      new MouseEvent('click', { bubbles: true }),
    );

    expect(section.querySelector('[data-result="original"]').textContent).toContain('R$ 5,00');
    expect(section.querySelector('[data-result="discount"]').textContent).toContain('R$ 0,75');
    expect(section.querySelector('[data-result="final"]').textContent).toContain('R$ 4,25');
  });

  // Confirma arredondamento em centavos e rejeição de preço vazio.
  it('rounds the discount to cents and rejects an empty price', () => {
    const { document, MouseEvent } = dom.window;
    const section = document.querySelector('#desconto');
    const priceInput = section.querySelector('input[name="preco-lata"]');
    const submit = section.querySelector('button[type="submit"]');

    priceInput.value = '1.01';
    submit.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(section.querySelector('[data-result="discount"]').textContent).toContain('R$ 0,15');
    expect(section.querySelector('[data-result="final"]').textContent).toContain('R$ 0,86');

    priceInput.value = '';
    submit.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(section.querySelector('[role="alert"]').textContent).toContain('Informe um valor válido');
  });
});
