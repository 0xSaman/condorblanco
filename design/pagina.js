// Cada página é um módulo do painel da página inicial. Desligado ou removido: a página sai do ar e os links para ela somem.
// O que for mudado na temporada do Evento de Verão (nome, datas, foto) aparece aqui também.
(() => {
  let g = {};
  try { g = JSON.parse(localStorage.getItem('cb-modulos') || 'null') || {}; } catch (e) {}
  if (/^#[0-9a-f]{6}$/i.test(g.cor || '')) document.documentElement.style.setProperty('--logo', g.cor); // cor da logo escolhida no painel
  const mod = g.mod || {}, temp = atualizar(g.temp) || TEMPORADA;
  const evs = porData(temp.anos[temp.ativa] || []), achar = (id) => evs.find((e) => e.id === id);
  const base = new Set(Object.values(TEMPORADA.anos).flat().map((e) => e.id)), pai = { espanhol: 'verao' };
  const ligado = (id) => {
    if (!id) return true;
    if (base.has(id) || achar(id)) return !!achar(id) && (mod[id] ?? true) && ligado('verao');
    return (mod[id] ?? true) && ligado(pai[id]);
  };
  const vivos = evs.filter((e) => ligado(e.id));
  const enderecoDe = (e) => e.pagina || 'evento.html?id=' + encodeURIComponent(e.id);
  const novo = (tag, classe, texto) => { const x = document.createElement(tag); if (classe) x.className = classe; if (texto) x.textContent = texto; return x; };
  const cartao = (e) => {
    const f = FOTOS[e.foto] || FOTOS.montanha, a = novo('a', 'cart'), q = novo('span', 'f'), t = novo('span', 't'), img = novo('img');
    a.href = enderecoDe(e); q.style.display = 'block'; img.src = f.url; img.alt = ''; img.style.objectPosition = f.pos; q.append(img);
    t.append(novo('span', 'n', e.nome), novo('span', 'd', quandoEvento(e))); t.firstChild.style.overflowWrap = 'anywhere';
    a.append(q, t); return a;
  };
  const pg = document.querySelector('main');
  const id = pg.dataset.pagina === 'evento' ? new URLSearchParams(location.search).get('id') || '-' : pg.dataset.pagina;
  const ev = achar(id), ehEvento = base.has(id) || !!ev || pg.dataset.pagina === 'evento';

  document.querySelectorAll('[data-ano]').forEach((x) => { x.textContent = temp.ativa; });
  document.querySelectorAll('[data-temporada]').forEach((x) => {
    const tipo = x.dataset.temporada, l = tipo === 'outros' ? vivos.filter((e) => e.id !== id).slice(0, 3) : vivos;
    if (tipo === 'es') x.replaceChildren(...l.map((e) => {
      const li = novo('li'), b = novo('b'), a = novo('a', '', e.nome); a.href = enderecoDe(e); b.append(a);
      li.append(b, novo('span', '', quandoEvento(e, false, 'es') + '. ' + (e.texto_es || ''))); return li;
    }));
    else x.replaceChildren(...l.map(cartao));
    if (!l.length && tipo === 'outros') x.closest('section').hidden = true;
    if (!l.length && tipo !== 'outros') x.replaceChildren(novo(tipo === 'es' ? 'li' : 'p', '', tipo === 'es' ? 'El programa de esta temporada sale pronto.' : 'A programação desta temporada sai em breve.'));
  });
  document.querySelectorAll('a[data-mod]').forEach((a) => {
    const e = achar(a.dataset.mod);
    if (!ligado(a.dataset.mod)) (a.closest('.passos li') || a).hidden = true;
    else if (e && a.classList.contains('cart')) a.replaceWith(cartao(e));
  });

  if (ev) {
    const saidas = ev.saidas || (ev.inicio ? [[ev.inicio, ev.fim]] : []), [d1, d2] = saidas[0] || [];
    const v = { ...ev, quando: quandoEvento(ev), dias: d1 ? Math.round((new Date(d2) - new Date(d1)) / 864e5) + 1 : 0 };
    if (new Set(saidas.map(([a, b]) => new Date(b) - new Date(a))).size > 1) v.dias = 0; // saídas com durações diferentes
    v.dias = v.dias ? v.dias + (v.dias === 1 ? ' dia' : ' dias') : '';
    document.querySelectorAll('[data-ev]').forEach((x) => {
      const c = x.dataset.ev;
      if (c === 'foto') { const f = FOTOS[ev.foto] || FOTOS.montanha; if (x.getAttribute('src') !== f.url) { x.src = f.url; x.alt = ''; } x.style.objectPosition = f.pos; return; }
      x.textContent = v[c] || '';
      const linha = x.closest('[data-campo]') || (c === 'texto' ? x : null);
      if (linha) linha.hidden = !v[c];
    });
    document.querySelectorAll('[data-saidas]').forEach((u) => {
      u.replaceChildren(...saidas.map(([a, b]) => { const li = novo('li', '', quando(a, b)); li.dataset.fim = b; return li; }));
      if (!saidas.length) u.append(novo('li', '', 'Datas em breve'));
    });
    document.querySelectorAll('[data-varias]').forEach((x) => { x.hidden = saidas.length < 2; });
    document.querySelectorAll('[data-uma]').forEach((x) => { if (saidas.length > 1) x.hidden = true; });
    document.title = ev.nome + ' | Proposta Condor Blanco';
  }
  if (ehEvento ? !ev || !ligado(id) : !ligado(id)) {
    const fora = ehEvento && !ev;
    pg.innerHTML = '<section class="sec" style="min-height: 60vh"><h1></h1><p class="lead"></p><div class="bots"><a class="bot b3" href="index.html">Voltar ao início</a></div></section>';
    pg.querySelector('h1').textContent = fora ? 'Evento fora da temporada' : 'Página desligada';
    pg.querySelector('p').textContent = fora ? 'Este evento não faz parte da programação de ' + temp.ativa + '.' : 'Este módulo está desligado no painel. Ligue de novo na página inicial, no botão Módulos.';
  }
  const hoje = new Date().toLocaleDateString('sv-SE');
  document.querySelectorAll('[data-fim]').forEach((e) => { if (e.dataset.fim < hoje) e.hidden = true; });
  // Abas da ficha do evento. O endereço guarda a aba aberta (#programacao), então dá para mandar o link dela.
  const abas = [...document.querySelectorAll('[data-aba]')], ficha = document.getElementById('ficha');
  const abrir = (nome) => abas.forEach((b) => {
    const sim = b.dataset.aba === nome;
    b.setAttribute('aria-selected', sim); b.tabIndex = sim ? 0 : -1;
    document.getElementById(b.dataset.aba).dataset.ativa = sim;
  });
  if (abas.length) {
    const daqui = (h) => abas.some((b) => '#' + b.dataset.aba === h);
    const escolher = (b) => { abrir(b.dataset.aba); history.replaceState(null, '', '#' + b.dataset.aba); };
    abrir(daqui(location.hash) ? location.hash.slice(1) : abas[0].dataset.aba);
    if (daqui(location.hash)) requestAnimationFrame(() => ficha.scrollIntoView());
    abas.forEach((b, i) => {
      b.addEventListener('click', () => escolher(b));
      b.addEventListener('keydown', (e) => {
        const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: abas.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); const x = abas[(n + abas.length) % abas.length]; escolher(x); x.focus();
      });
    });
    pg.querySelectorAll('a[href^="#"]').forEach((a) => { const h = a.getAttribute('href'); if (daqui(h)) a.addEventListener('click', (e) => { e.preventDefault(); escolher(abas.find((b) => '#' + b.dataset.aba === h)); document.querySelector('.abas').scrollIntoView({ block: 'start' }); }); });
  }
  document.querySelectorAll('.menu-cel a').forEach((a) => a.addEventListener('click', () => { a.closest('details').open = false; }));
})();
