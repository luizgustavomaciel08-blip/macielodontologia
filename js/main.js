/* =========================================================
   main.js — JavaScript puro, sem bibliotecas externas.
   Todo JS fica neste arquivo (a CSP bloqueia JS inline).
   O site funciona mesmo se este arquivo não carregar.
   ========================================================= */
'use strict';

// Marca que o JS está ativo (o CSS só recolhe o menu nesse caso).
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  iniciarMenu();
  iniciarTopoRolado();
  destacarSecaoAtual();
  atualizarAno();
  protegerLinksExternos();
});

/* ---------- Menu do celular ---------- */
function iniciarMenu() {
  var botao = document.querySelector('.menu-botao');
  var menu = document.getElementById('menu-principal');
  if (!botao || !menu) return;

  function abrir(estado) {
    botao.setAttribute('aria-expanded', String(estado));
    menu.classList.toggle('aberto', estado);
  }

  botao.addEventListener('click', function () {
    abrir(botao.getAttribute('aria-expanded') !== 'true');
  });

  // Fecha ao escolher um item do menu
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) abrir(false);
  });

  // Fecha com a tecla Esc e devolve o foco ao botão
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && botao.getAttribute('aria-expanded') === 'true') {
      abrir(false);
      botao.focus();
    }
  });

  // Ao virar para desktop, garante que o estado não fique "preso"
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function () {
    abrir(false);
  });
}

/* ---------- Sombra no topo ao rolar ---------- */
function iniciarTopoRolado() {
  var topo = document.querySelector('.topo');
  if (!topo) return;
  var pendente = false;
  window.addEventListener('scroll', function () {
    if (pendente) return;
    pendente = true;
    window.requestAnimationFrame(function () {
      topo.classList.toggle('topo--rolado', window.scrollY > 10);
      pendente = false;
    });
  }, { passive: true });
}

/* ---------- Destaca no menu a seção visível ---------- */
function destacarSecaoAtual() {
  if (!('IntersectionObserver' in window)) return;
  var links = document.querySelectorAll('.menu__lista a[href^="#"]');
  if (!links.length) return;

  var mapa = {};
  links.forEach(function (link) { mapa[link.getAttribute('href').slice(1)] = link; });

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      links.forEach(function (l) { l.classList.remove('ativo'); l.removeAttribute('aria-current'); });
      var ativo = mapa[entrada.target.id];
      if (ativo) { ativo.classList.add('ativo'); ativo.setAttribute('aria-current', 'true'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  Object.keys(mapa).forEach(function (id) {
    var secao = document.getElementById(id);
    if (secao) observador.observe(secao);
  });
}

/* ---------- Ano automático no rodapé ---------- */
function atualizarAno() {
  var ano = document.getElementById('ano');
  // textContent (e não innerHTML) evita qualquer injeção de HTML
  if (ano) ano.textContent = String(new Date().getFullYear());
}

/* ---------- Segurança extra: todo link que abre nova aba recebe noopener ---------- */
function protegerLinksExternos() {
  document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
    var rel = (a.getAttribute('rel') || '').split(/\s+/);
    if (rel.indexOf('noopener') === -1) rel.push('noopener');
    if (rel.indexOf('noreferrer') === -1) rel.push('noreferrer');
    a.setAttribute('rel', rel.join(' ').trim());
  });
}

/* ---------- Utilitário: gerar link do WhatsApp com segurança ----------
   Use se precisar criar links via JS (ex.: mensagens diferentes por serviço).
   encodeURIComponent codifica acentos e espaços corretamente. */
function linkWhatsApp(numero, mensagem) {
  var soDigitos = String(numero).replace(/\D/g, ''); // 55 + DDD + número
  return 'https://wa.me/' + soDigitos + '?text=' + encodeURIComponent(mensagem);
}
