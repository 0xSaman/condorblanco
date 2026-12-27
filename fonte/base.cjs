// Peças usadas por todas as páginas. Links internos são escritos como @pagina ou @inicio#secao.
const LADO = 'clamp(20px, 5vw, 72px)';
const css = `html{scroll-behavior:smooth;scroll-padding-top:92px}
body{margin:0;background:#17281f}
.pg{font-family:'DM Sans',sans-serif;color:#14201a;background:#e9eee9;font-size:18px;line-height:1.55}
.pg *{box-sizing:border-box}
.pg a{color:inherit;text-decoration:none}.pg a:hover{text-decoration:underline;text-underline-offset:6px}
.pg a:focus-visible,.pg summary:focus-visible{outline:3px solid #f0b45a;outline-offset:3px}
.pg h1,.pg h2,.pg h3{margin:0;font-family:'IM Fell English',serif;font-weight:400;letter-spacing:-.015em;text-wrap:balance}
.pg h1{font-size:clamp(50px,7vw,104px);line-height:.98;letter-spacing:-.02em}
.pg h2{font-size:clamp(36px,4.2vw,60px);line-height:1.04}
.pg h3{font-size:30px;line-height:1.12}
.pg p{margin:0}.pg p+p{margin-top:16px}
.pg ul,.pg ol,.pg dl,.pg dd{margin:0;padding:0;list-style:none}
.pg img{display:block;width:100%;height:100%;object-fit:cover}
.pg .marca{display:block;flex:none;color:var(--logo,#e0c083)}
.casa{display:flex;align-items:center;gap:14px}
.topo{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:76px;padding:10px ${LADO};background:#17281f;color:#edf2ec;font-size:17px;font-weight:500}
.topo nav{display:flex;gap:36px}.topo nav a{display:inline-flex;align-items:center;min-height:44px;white-space:nowrap}
.topo nav a[aria-current]{box-shadow:inset 0 -2px #f0b45a}
.topo .fim{display:flex;align-items:center;gap:20px}
.entrar{display:inline-flex;align-items:center;min-height:46px;padding:0 24px;border:1.5px solid #edf2ec;border-radius:23px}
.menu-cel{display:none}
.menu-cel summary{display:flex;align-items:center;min-height:46px;padding:0 20px;border-radius:23px;background:#f0b45a;color:#14201a;font-weight:600;cursor:pointer;list-style:none}
.menu-cel summary::-webkit-details-marker{display:none}
.menu-cel div{position:absolute;left:0;right:0;top:100%;padding:0 ${LADO} 20px;background:#17281f;box-shadow:0 24px 40px rgba(8,16,12,.4)}
.menu-cel div a{display:flex;align-items:center;min-height:54px;border-top:1px solid rgba(237,242,236,.25);font-size:19px}
.capa{position:relative;min-height:600px;display:flex;align-items:flex-end;overflow:hidden;color:#fff;background:#17281f}
.capa>img{position:absolute;inset:0}
.capa>div{position:relative;flex:1;padding:240px ${LADO} 56px;background:linear-gradient(0deg,rgba(9,18,14,.93) 0%,rgba(9,18,14,.66) 48%,rgba(9,18,14,0) 100%)}
.dupla{display:grid;grid-template-columns:1.1fr 1fr;min-height:560px;background:#17281f;color:#edf2ec}
.dupla>div{align-self:center;padding:64px ${LADO}}
.dupla figure{margin:0;position:relative;min-height:320px}.dupla figure img{position:absolute;inset:0}
.volta{display:inline-flex;align-items:center;min-height:44px;margin-bottom:8px;font-weight:600;text-decoration:underline!important;text-underline-offset:6px}
.quando{font-size:21px;font-weight:500;margin-bottom:6px!important}
.lead{margin-top:18px!important;font-size:21px;line-height:1.5;max-width:54ch}
.bots{display:flex;flex-wrap:wrap;gap:14px;margin-top:28px}
.bot{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:8px 28px;border-radius:27px;font-size:17px;font-weight:600;line-height:1.25;text-align:center}
.pg a.b1{background:#f0b45a;color:#14201a}.pg a.b2{border:1.5px solid currentColor}.pg a.b3{background:#17281f;color:#edf2ec}
.sec{padding:84px ${LADO}}
.esc{background:#17281f;color:#edf2ec}.med{background:#dfe7df}
.duo{display:grid;grid-template-columns:1fr 1.7fr;gap:28px 72px}
.duo .corpo{max-width:68ch}
.pg .fatos{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px 32px;padding:34px ${LADO};background:#dfe7df}
.fatos dt{font-size:16px}.fatos dd{margin-top:3px;font-size:21px;font-weight:600;line-height:1.3}
.lst{columns:2;column-gap:44px;border-top:1.5px solid currentColor}
.lst li{break-inside:avoid;padding:13px 0;border-bottom:1px solid rgba(110,135,118,.6)}
.lst.um{columns:1}
.lst b,.passos b{font-weight:600}
.passos li{display:grid;grid-template-columns:190px minmax(0,1fr);gap:4px 28px;padding:16px 0;border-top:1px solid rgba(110,135,118,.6)}
.passos li:last-child{border-bottom:1px solid rgba(110,135,118,.6)}
.quatro{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:30px}
.tres{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.quatro h3,.meio{margin-bottom:10px!important}
.larga{height:440px;overflow:hidden}
.cart{display:block;border-radius:16px;overflow:hidden;background:#f6f9f5;color:#14201a!important}
.cart .f{height:210px;overflow:hidden}.cart img{transition:transform .9s ease}.cart:hover img{transform:scale(1.045)}
.cart:hover{text-decoration:none!important}
.cart .t{display:block;padding:18px 22px 22px}.cart .n{display:block;font-family:'IM Fell English',serif;font-size:30px;line-height:1.1}
.cart .d{display:block;margin-top:5px;font-size:17px}
.duv details{border-top:1px solid rgba(110,135,118,.6)}.duv details:last-child{border-bottom:1px solid rgba(110,135,118,.6)}
.duv summary{display:flex;justify-content:space-between;align-items:center;gap:20px;min-height:62px;padding:12px 0;font-size:19px;font-weight:600;line-height:1.35;cursor:pointer;list-style:none}
.duv summary::-webkit-details-marker{display:none}
.duv summary::after{content:'';flex:none;width:11px;height:11px;margin-right:6px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .2s}
.duv details[open] summary::after{transform:rotate(-135deg)}
.duv details p{padding:0 0 20px;max-width:66ch}
.nota{padding:22px 26px;border-radius:16px;background:#f3dcbc;color:#2b1c08}
.ficha{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:32px 64px;align-items:start;padding:52px ${LADO} 76px}
.resumo{grid-column:2;grid-row:1;position:sticky;top:100px;padding:24px 28px 28px;border-radius:16px;background:#17281f;color:#edf2ec}
.resumo dl{margin-top:-13px!important}.resumo dl>div{padding:13px 0;border-bottom:1px solid rgba(237,242,236,.22)}
.resumo dt{font-size:16px;color:#ccd8cd}.resumo dd{margin-top:1px;font-size:19px;font-weight:600;line-height:1.35;overflow-wrap:anywhere}
.saidas li{padding:3px 0}
.resumo .bot{width:100%;margin-top:22px}.resumo .obs{margin-top:16px;font-size:16px;color:#ccd8cd}.resumo .obs a{color:#edf2ec;font-weight:600;text-decoration:underline;text-underline-offset:5px}
.conteudo{grid-column:1;grid-row:1;min-width:0;min-height:480px}
.abas{display:flex;flex-wrap:wrap;gap:8px}
.abas button{min-height:48px;padding:0 20px;border:1.5px solid rgba(23,40,31,.4);border-radius:24px;background:none;color:#14201a;font:600 17px 'DM Sans',sans-serif;cursor:pointer;transition:background .2s ease}
.abas button:hover{background:#dfe7df}.abas button[aria-selected=true]{background:#17281f;border-color:#17281f;color:#edf2ec}
.abas button:focus-visible{outline:3px solid #7c4f22;outline-offset:3px}
.aba{padding-top:34px;animation:aba .3s ease}.aba[data-ativa=false]{display:none}
@keyframes aba{from{opacity:0;transform:translateY(8px)}}
.aba h2{margin-bottom:14px;font-size:clamp(34px,3.2vw,44px)}.aba h3{margin:34px 0 12px;font-size:28px}
.aba>p{max-width:68ch}.aba .lst li{padding:11px 0}.aba .pos{margin-top:18px}.aba .nota{margin-top:26px;max-width:none}
.dias{columns:2;column-gap:44px;border-top:1.5px solid currentColor}
.dias li{display:grid;grid-template-columns:104px minmax(0,1fr);gap:4px 14px;break-inside:avoid;padding:11px 0;border-bottom:1px solid rgba(110,135,118,.6)}
.dias b{font-weight:600;color:#7c4f22}.dias.uma{columns:1}
.itens li{line-height:1.45}
.blocos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.blocos li{padding:18px 22px 20px;border-radius:16px;background:#f6f9f5}.blocos b,.etapas b{display:block;font-size:19px;font-weight:600}
.etapas{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:24px 28px;counter-reset:e}
.etapas li{counter-increment:e}.etapas li::before{content:counter(e);display:grid;place-items:center;width:38px;height:38px;margin-bottom:12px;border-radius:50%;background:#f0b45a;color:#14201a;font-weight:600}
.escola{display:grid;grid-template-columns:1fr 1.25fr;align-items:stretch}
.escola .f{min-height:460px;position:relative}.escola .f img{position:absolute;inset:0}
.escola .t{padding:64px ${LADO};align-self:center}
.escola .t h2{margin-bottom:6px}
.pe{display:flex;flex-wrap:wrap;justify-content:space-between;gap:20px 60px;padding:44px ${LADO} 60px;background:#0f1c15;color:#ccd8cd;font-size:16px}
.pe .marca{margin-bottom:14px}.pe p{max-width:66ch}
[hidden]{display:none!important}
@media (max-width:1100px){.topo nav{gap:18px;font-size:16px}.topo{gap:14px}.pg .fatos,.quatro{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:1100px){.ficha{grid-template-columns:minmax(0,1fr) 290px;gap:32px 28px}.resumo{padding:22px 22px 24px}.dias{columns:1}}
@media (max-width:1200px){.abas{gap:6px}.abas button{padding:0 13px;font-size:16px}}
@media (max-width:1000px){.topo nav,.so-tela{display:none!important}.menu-cel{display:block}}
@media (max-width:900px){
.ficha{grid-template-columns:minmax(0,1fr);padding-top:20px;padding-bottom:56px}.resumo,.conteudo{grid-column:1;grid-row:auto;position:static}.conteudo{min-height:0}
.resumo dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 20px}.resumo dl>.toda{grid-column:1/-1}
.resumo dd{font-size:18px}
.dupla,.duo,.escola{grid-template-columns:minmax(0,1fr)}.dupla figure{order:-1}
.tres{grid-template-columns:minmax(0,1fr)}
.sec{padding-top:60px;padding-bottom:60px}.larga{height:280px}.escola .f{min-height:300px}.escola .t{padding-top:36px;padding-bottom:56px}
.passos li{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:620px){.blocos:not(.par){grid-template-columns:minmax(0,1fr)}.blocos.par{gap:10px}.blocos.par li{padding:14px 16px}.abas button{padding:0 11px}.etapas{grid-template-columns:minmax(0,1fr);gap:20px}.etapas li{display:grid;grid-template-columns:38px minmax(0,1fr);gap:0 16px}.etapas li::before{grid-row:1/3;margin:0}.topo .logo{height:42px!important}.casa{gap:10px}.topo{gap:12px}.lst{columns:1}.quatro{grid-template-columns:minmax(0,1fr)}}
@media (prefers-reduced-motion:reduce){.aba{animation:none}html{scroll-behavior:auto}.cart img{transition:none}.cart:hover img{transform:none}}
`;
const T = {
  pt: { menu: [['evento-de-verao', 'Evento de Verão'], ['inicio#agenda', 'Agenda'], ['escolas', 'Escolas'], ['inicio#formacao', 'Cursos'], ['inicio#paises', 'Países']], outra: ['verano', 'Español', 'es'], entrar: 'Entrar', nav: 'Principal', ver: 'Veja também',
    pe: 'Proposta de design, não é o site oficial. Informações reunidas nas páginas públicas da Condor Blanco em dezembro de 2026. Fotos das páginas e dos perfis oficiais.', volta: 'Voltar ao início' },
  es: { menu: [['verano', 'Evento de Verano'], ['inicio#agenda', 'Agenda'], ['escolas', 'Escuelas'], ['inicio#formacao', 'Cursos'], ['inicio#paises', 'Países']], outra: ['evento-de-verao', 'Português', 'pt-BR'], entrar: 'Entrar', nav: 'Principal', ver: 'Mira también',
    pe: 'Propuesta de diseño, no es el sitio oficial. Información reunida en las páginas públicas de Condor Blanco en diciembre de 2026. Fotos de las páginas y perfiles oficiales.', volta: 'Volver al inicio' }
};
const foto = (f, alt, pos = '50% 50%') => `<img src="fotos/${f}.jpg" alt="${alt}" style="object-position: ${pos}">`;
const bot = (txt, href, t = 'b1') => `<a class="bot ${t}" href="${href}">${txt}</a>`;
const bots = (...b) => `<div class="bots">${b.join('')}</div>`;
const capa = ({ f, alt, pos, volta = ['@inicio', 'Início'], quando, h1, lead, b = [] }) => `<header class="capa">${foto(f, alt, pos)}<div><a class="volta" href="${volta[0]}">${volta[1]}</a>${quando ? `<p class="quando">${quando}</p>` : ''}<h1>${h1}</h1><p class="lead">${lead}</p>${b.length ? bots(...b) : ''}</div></header>`;
const dupla = ({ f, alt, pos, volta = ['@inicio', 'Início'], quando, h1, lead, b = [], cor }) => `<header class="dupla"${cor ? ` style="background: ${cor}"` : ''}><div><a class="volta" href="${volta[0]}">${volta[1]}</a>${quando ? `<p class="quando">${quando}</p>` : ''}<h1 style="font-size: clamp(44px, 5.4vw, 80px)">${h1}</h1><p class="lead">${lead}</p>${b.length ? bots(...b) : ''}</div><figure>${foto(f, alt, pos)}</figure></header>`;
const fatos = (l) => `<dl class="fatos">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const sec = (h, cor = '', id = '') => `<section class="sec ${cor}"${id ? ` id="${id}"` : ''}>${h}</section>`;
const duo = (t, corpo, cor, id) => sec(`<div class="duo"><h2>${t}</h2><div class="corpo">${corpo}</div></div>`, cor, id);
const p = (...x) => x.map((t) => `<p>${t}</p>`).join('');
const lst = (l, c = '') => `<ul class="lst ${c}">${l.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const passos = (l) => `<ol class="passos">${l.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>`;
const quatro = (l) => `<div class="quatro">${l.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`;
const larga = (f, alt, pos) => `<div class="larga">${foto(f, alt, pos)}</div>`;
const duv = (l) => `<div class="duv">${l.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const cart = ([href, f, nome, d, pos = '50% 50%']) => `<a class="cart" href="${href}"><span class="f" style="display: block">${foto(f, '', pos)}</span><span class="t"><span class="n">${nome}</span><span class="d">${d}</span></span></a>`;
const veja = (l, t = 'Veja também') => sec(`<h2 style="margin-bottom: 30px">${t}</h2><div class="tres">${l.map(cart).join('')}</div>`, 'med');
// Ficha do evento: quadro de resumo e as mesmas cinco abas em todos os eventos
const dias = (l, c = '') => `<ol class="dias ${c}">${l.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>`;
const blocos = (l, c = '') => `<ul class="blocos ${c}">${l.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>`;
const etapas = (l) => `<ol class="etapas">${l.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>`;
const ABAS = [['evento', 'O evento'], ['programacao', 'Programação'], ['estadia', 'Estadia'], ['participar', 'Participar'], ['chegar', 'Como chegar']];
const ficha = (resumo, c) => `<section class="ficha" id="ficha"><aside class="resumo" aria-label="Resumo">${resumo}</aside><div class="conteudo"><div class="abas" role="tablist" aria-label="Informações do evento">${ABAS.map(([id, n], i) => `<button type="button" role="tab" id="aba-${id}" aria-controls="${id}" aria-selected="${!i}" data-aba="${id}">${n}</button>`).join('')}</div>${ABAS.map(([id], i) => `<div class="aba" role="tabpanel" id="${id}" aria-labelledby="aba-${id}" data-ativa="${!i}">${c[id]}</div>`).join('')}</div></section>`;
module.exports = { ABAS, dias, blocos, etapas, ficha, css, T, foto, bot, bots, capa, dupla, fatos, sec, duo, p, lst, passos, quatro, larga, duv, cart, veja };
