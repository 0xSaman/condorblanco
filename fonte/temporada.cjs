// Eventos que acontecem dentro do Evento de Verão. Para mudar o que todos veem, edite temporada.json e rode montar.cjs.
const fs = require('fs');
const TEMPORADA = JSON.parse(fs.readFileSync(__dirname + '/temporada.json', 'utf8'));
const FOTOS = [['montanha', 'Montanha ao nascer do sol', '40% 60%'], ['maos', 'Mãos com uma flor na água', '38% 40%'], ['acampamento', 'Acampamento ao anoitecer', '50% 60%'], ['suryavan', 'Suryavan Solar', '50% 12%'], ['tenda', 'Tenda de suor e fogueira', '60% 40%'], ['tipi', 'Tipi na mata', '78% 45%'], ['trilha', 'Trilha na mata', '46% 85%'], ['cabana', 'Bosque', '50% 60%'], ['rio', 'Rio de pedras', '40% 50%'], ['roda', 'Roda de pessoas', '50% 40%'], ['condor', 'Fogueira e condor', '60% 50%'], ['inverno', 'Pico nevado', '50% 40%']];
// Este trecho vai igual para a página inicial e para temporada.js
const codigo = (fotos) => `const TEMPORADA = ${JSON.stringify(TEMPORADA)};
const FOTOS = ${JSON.stringify(Object.fromEntries(FOTOS.map(([k, n, pos]) => [k, { url: fotos(k), nome: n, pos }])))};
const MESES = { pt: 'janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split(' '), es: 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ') };
// "11 a 18 de janeiro", "25 de janeiro a 3 de fevereiro" ou, no modo curto, "25 jan a 3 fev"
const quando = (ini, fim, curto, l = 'pt') => {
  if (!ini) return l === 'es' ? 'Fechas por confirmar' : 'Datas em breve';
  const [a, b] = [ini, fim || ini].map((d) => d.split('-').map(Number)), m = (x) => MESES[l][x[1] - 1], ate = l === 'es' ? ' al ' : ' a ';
  if (ini === (fim || ini)) return a[2] + ' de ' + m(a);
  if (a[1] === b[1]) return a[2] + ate + b[2] + ' de ' + m(a);
  return curto ? a[2] + ' ' + m(a).slice(0, 3) + ate + b[2] + ' ' + m(b).slice(0, 3) : a[2] + ' de ' + m(a) + ate + b[2] + ' de ' + m(b);
};
// Evento com várias saídas: "7 saídas, de 26 de dezembro a 17 de fevereiro"
const quandoEvento = (e, curto, l = 'pt') => {
  const n = (e.saidas || []).length;
  if (n < 2 || curto) return quando(e.inicio, e.fim, curto, l);
  return n + (l === 'es' ? ' salidas, del ' : ' saídas, de ') + quando(e.inicio, e.fim, 0, l);
};
// Quem já mudou a temporada no navegador recebe também os eventos incluídos depois (campo "desde")
// e a foto ou o texto novos, se ainda estava com os antigos (campo "antes")
const atualizar = (t) => {
  if (!t || !t.anos || t.v === TEMPORADA.v) return t || null;
  const novo = JSON.parse(JSON.stringify(t));
  Object.entries(TEMPORADA.anos).forEach(([ano, l]) => { if (novo.anos[ano]) l.forEach((e) => { if ((e.desde || 1) > t.v && !novo.anos[ano].some((x) => x.id === e.id)) novo.anos[ano].push(e); const s = novo.anos[ano].find((x) => x.id === e.id); Object.entries(e.antes || {}).forEach(([c, l]) => { if (s && l.includes(s[c])) s[c] = e[c]; }); }); });
  novo.v = TEMPORADA.v;
  return novo;
};
const porData = (l) => [...l].sort((x, y) => (x.inicio || '9').localeCompare(y.inicio || '9'));
`;
const { quando, quandoEvento, porData } = new Function(codigo((k) => k) + 'return { quando, quandoEvento, porData }')();
module.exports = { TEMPORADA, FOTOS, codigo, quando, quandoEvento, porData };
