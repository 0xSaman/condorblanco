// Gerado de fonte/temporada.json
const TEMPORADA = {"v":3,"ativa":"2027","anos":{"2027":[{"id":"soma","nome":"Soma Soul","inicio":"2027-01-11","fim":"2027-01-18","texto":"Retiro somático e sensorial para voltar ao corpo com atenção.","texto_es":"Retiro somático y sensorial, con Sol Deva Nita e invitados.","conducao":"Sol Deva Nita e convidados","publico":"","foto":"maos","pagina":"soma-soul.html"},{"id":"surya","nome":"Surya Week","inicio":"2027-01-18","fim":"2027-01-25","texto":"Semana iniciática com Suryavan Solar, fundador da Condor Blanco.","texto_es":"Semana iniciática con Suryavan Solar.","conducao":"Suryavan Solar","publico":"","foto":"suryavan","pagina":"surya-week.html","antes":{"foto":["acampamento"],"texto":["A semana iniciática, com imersão nos quatro elementos.","Semana iniciática nos quatro elementos, com Suryavan Solar, fundador da Condor Blanco."]}},{"id":"tipi","nome":"Tipi da Lua","inicio":"2027-01-25","fim":"2027-02-03","texto":"Retiro feminino na Montanha Condor Blanco.","texto_es":"Retiro femenino.","conducao":"","publico":"Mulheres","foto":"tipi","pagina":"tipi-da-lua.html"},{"id":"busca","desde":2,"nome":"Busca de Visão","inicio":"2027-01-25","fim":"2027-02-03","texto":"Rito de passagem com um tempo a sós e em silêncio na natureza.","texto_es":"Búsqueda de Visión, un rito de paso, también llamado Visión del Halcón.","conducao":"Suryavan Solar e Sol Deva Nita","publico":"","foto":"trilha","pagina":"busca-de-visao.html"},{"id":"atman","desde":2,"nome":"Retiro Atman","inicio":"2026-12-26","fim":"2027-02-17","saidas":[["2026-12-26","2027-01-04"],["2027-01-02","2027-01-11"],["2027-01-11","2027-01-20"],["2027-01-18","2027-01-27"],["2027-01-25","2027-02-03"],["2027-02-01","2027-02-10"],["2027-02-08","2027-02-17"]],"texto":"Uma cabana, silêncio e o seu próprio ritmo.","texto_es":"Cabaña, silencio y ritmo propio.","conducao":"","publico":"","foto":"cabana","pagina":"atman.html"}]}};
const FOTOS = {"montanha":{"url":"fotos/montanha.jpg","nome":"Montanha ao nascer do sol","pos":"40% 60%"},"maos":{"url":"fotos/maos.jpg","nome":"Mãos com uma flor na água","pos":"38% 50%"},"acampamento":{"url":"fotos/acampamento.jpg","nome":"Acampamento ao anoitecer","pos":"50% 60%"},"suryavan":{"url":"fotos/suryavan.jpg","nome":"Suryavan Solar","pos":"50% 12%"},"tenda":{"url":"fotos/tenda.jpg","nome":"Tenda de suor e fogueira","pos":"60% 40%"},"tipi":{"url":"fotos/tipi.jpg","nome":"Tipi na mata","pos":"70% 45%"},"trilha":{"url":"fotos/trilha.jpg","nome":"Trilha na mata","pos":"50% 75%"},"cabana":{"url":"fotos/cabana.jpg","nome":"Bosque","pos":"50% 60%"},"rio":{"url":"fotos/rio.jpg","nome":"Rio de pedras","pos":"40% 50%"},"roda":{"url":"fotos/roda.jpg","nome":"Roda de pessoas","pos":"50% 40%"},"condor":{"url":"fotos/condor.jpg","nome":"Fogueira e condor","pos":"60% 50%"},"inverno":{"url":"fotos/inverno.jpg","nome":"Pico nevado","pos":"50% 40%"}};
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
