// Cada página é um módulo do painel da página inicial. Desligado: a página sai do ar e os links para ela somem.
(() => {
  let mod = {};
  try { mod = (JSON.parse(localStorage.getItem('cb-modulos') || 'null') || {}).mod || {}; } catch (e) {}
  const pai = { soma: 'retiros', surya: 'retiros', tipi: 'retiros', espanhol: 'retiros' };
  const ligado = (id) => !id || ((mod[id] ?? true) && ligado(pai[id]));
  document.querySelectorAll('[data-mod]').forEach((a) => { if (!ligado(a.dataset.mod)) (a.closest('.passos li') || a).hidden = true; });
  const pg = document.querySelector('main');
  if (!ligado(pg.dataset.pagina)) {
    pg.innerHTML = '<section class="sec" style="min-height: 60vh"><h1>Página desligada</h1><p class="lead">Este módulo está desligado no painel. Ligue de novo na página inicial, no botão Módulos.</p><div class="bots"><a class="bot b3" href="index.html">Voltar ao início</a></div></section>';
  }
  const hoje = new Date().toLocaleDateString('sv-SE');
  document.querySelectorAll('[data-fim]').forEach((e) => { if (e.dataset.fim < hoje) e.hidden = true; });
  document.querySelectorAll('.menu-cel a').forEach((a) => a.addEventListener('click', () => { a.closest('details').open = false; }));
})();
