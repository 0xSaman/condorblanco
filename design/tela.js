// Motor mínimo das telas: preenche o <template id="tela"> com os valores de renderVals()
// e atualiza só o que mudou. Entende {{valor}}, <sc-for>, <sc-if> e eventos on*.
class DCLogic {
  props = {};
  state = {};
  setState(p) { this.state = { ...this.state, ...p }; desenhar(); }
}
let tela, desenhando = false;
const achar = (escopo, caminho) => {
  if (caminho === 'true') return true;
  if (caminho === 'false') return false;
  return caminho.split('.').reduce((o, k) => (o == null ? undefined : o[k]), escopo);
};
const FURO = /\{\{\s*([\w.$]+)\s*\}\}/g;
const preencher = (txt, escopo) => txt.replace(FURO, (_, c) => achar(escopo, c) ?? '');
const inteiro = (txt, escopo) => { const m = /^\{\{\s*([\w.$]+)\s*\}\}$/.exec(txt); return m ? achar(escopo, m[1]) : preencher(txt, escopo); };
const EVENTOS = { onclick: 'onclick', onchange: 'oninput', onsubmit: 'onsubmit' };

function montarNo(no, escopo, destino) {
  if (no.nodeType === 3) { destino.append(preencher(no.nodeValue, escopo)); return; }
  if (no.nodeType !== 1) return;
  const filhos = (e, d) => no.childNodes.forEach((f) => montarNo(f, e, d));
  if (no.localName === 'sc-if') { if (inteiro(no.getAttribute('value'), escopo)) filhos(escopo, destino); return; }
  if (no.localName === 'sc-for') {
    (inteiro(no.getAttribute('list'), escopo) || []).forEach((v) => filhos({ ...escopo, [no.getAttribute('as')]: v }, destino));
    return;
  }
  const el = no.cloneNode(false);
  for (const { name, value } of [...el.attributes]) {
    if (EVENTOS[name]) { el.removeAttribute(name); el[EVENTOS[name]] = inteiro(value, escopo); }
    else if (value.includes('{{')) el.setAttribute(name, preencher(value, escopo));
  }
  filhos(escopo, el);
  destino.append(el);
}
function casar(velho, novo) {
  const a = [...velho.childNodes], b = [...novo.childNodes];
  b.forEach((n, i) => {
    const v = a[i];
    if (!v) { velho.append(n); return; }
    if (v.nodeType !== n.nodeType || v.nodeName !== n.nodeName || v.id !== n.id) { v.replaceWith(n); return; }
    if (n.nodeType === 3) { if (v.nodeValue !== n.nodeValue) v.nodeValue = n.nodeValue; return; }
    for (const { name } of [...v.attributes]) if (!n.hasAttribute(name)) v.removeAttribute(name);
    for (const { name, value } of [...n.attributes]) if (v.getAttribute(name) !== value) v.setAttribute(name, value);
    Object.values(EVENTOS).forEach((e) => { v[e] = n[e]; });
    if (v.localName === 'input' && v.value !== n.getAttribute('value')) v.value = n.getAttribute('value') || '';
    casar(v, n);
  });
  a.slice(b.length).forEach((v) => v.remove());
}
function desenhar() {
  if (!tela || desenhando) return;
  desenhando = true;
  const novo = document.createElement('div');
  const valores = tela.renderVals();
  document.getElementById('tela').content.childNodes.forEach((n) => montarNo(n, valores, novo));
  casar(document.getElementById('app'), novo);
  desenhando = false;
}
function abrirTela(Componente) { tela = new Componente(); desenhar(); tela.componentDidMount?.(); if (location.hash) document.querySelector(location.hash)?.scrollIntoView(); }
