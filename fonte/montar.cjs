// Gera design/ a partir de fonte/. Uso: node fonte/montar.cjs
const fs=require('fs'),S=__dirname+'/telas/',O=__dirname+'/../design/';
const PG=require('./paginas.cjs'),{ABAS,css,T}=require('./base.cjs'),{codigo}=require('./temporada.cjs'),LG=require('./logo.cjs');
// Marcas [[DEFS]] e [[LOGO altura]] viram o desenho da logo; o desenho já posto é atualizado se fonte/logo.svg mudar
const comLogo=x=>x.replace(/\[\[DEFS\]\]/g,()=>LG.defs).replace(/\[\[LOGO ([\w.]+)\]\]/g,(q,a)=>LG.logo(a)).replace(/<svg id="logo-desenho"[\s\S]*?<\/symbol><\/svg>/g,()=>LG.defs);
for(const f of ['Main','Retiro','Sistema']){const p=__dirname+'/telas/'+f+'.dc.html';fs.writeFileSync(p,comLogo(fs.readFileSync(p,'utf8')))}
const B={'4b41453ab5d27edfc811ae787ddc034b':'fotos/montanha-2027.jpg','108776542d01d21d77846619df902c72':'fotos/suryavan.jpg','4af85ed543f1ed6bc71ae53b31ae817f':'fotos/tenda.jpg','7cf77a24fa152181de5573b65b299bb7':'fotos/montanha.jpg','989c35e16c23154b1a237abff5da6739':'fotos/inverno.jpg','7874e38d96088dd9617f037d91e04520':'fotos/cabana.jpg','2926b1021658594c5a181769ea3e703b':'fotos/trilha.jpg','e34fa1d6f3347566958baec0d23c783c':'fotos/mata.jpg','5c1a17a17cb0c42f546e953710ed77eb':'fotos/tipi.jpg','42ac616682fbc5ade08dcb8d5d939556':'fotos/tipi-outono.jpg','1d04f6a4fc6aacfcfd7e3be0267464e9':'fotos/rio.jpg','b3b65e275347abc83ab68f6d902b727d':'fotos/acampamento.jpg','6ac7d556584aebbfdfbc0a86394d003d':'fotos/maos.jpg','c93298d3d1cf7bd9d2a9bc7ba3c78608':'fotos/fogueira.jpg','4f4f5ac2b1badf0f91efba714bc2c21b':'fotos/roda.jpg','ff8ca73454651d8dc54582507bbb2453':'fotos/pico.jpg','c8c48d8b5a85b0bc5c15c619d84c9737':'fotos/condor.jpg','0b4d642ab2c00d7452aaaab71f8c4d2d':'fotos/yaikin.jpg',c4faa607e504be2e0c34fa680a94fe83:'img/terra.jpg','400e4533e63d94c3f90c79845c418743':'img/agua.jpg',ffbf6b330d785e3a74ad342a6c956c3b:'img/ar.jpg','0868d0844eb35c2a6f7d9a056a04fc97':'img/fogo.jpg','549b6116eabd5bcb21183a8291372947':'img/fogo.jpg','2fc10f44dc7bca8fc07ac23a84680557':'img/soma.jpg','4c4d3a5eeb1c58fba79fa795ac0a7f91':'img/surya.jpg',dc489b741a60e7ea90c3e58faba5d4e3:'img/visao.jpg',e5997ad1ed82062faf4bf6e1a1463a38:'img/tipi.jpg','533a7e76c2ca5499af8eac5e3eaeee83':'img/yaikin.jpg','235514de1ea7338e65ba745076430eb2':'fontes/im-fell-english.woff2'};
const N={Main:'index',Retiro:'retiro',Jornada:'jornada',Sistema:'guia-visual'};
const F={...N};for(const x of PG)N[x.dc]=x.slug;
class DCLogic{constructor(){this.props={};this.state={}}setState(){}}
const troca=out=>{for(const k in B)out=out.split('/_blob/'+k).join(B[k]);for(const k in N)out=out.replace(new RegExp('\\b'+k+'\\.dc\\.html','g'),N[k]+'.html');return out};
// Dados da temporada: entram na página inicial e em temporada.js
const idFoto=Object.fromEntries(Object.entries(B).map(([k,v])=>[v,k]));
{const p=S+'Main.dc.html',x=fs.readFileSync(p,'utf8');fs.writeFileSync(p,x.replace(/\/\*TEMPORADA\*\/[\s\S]*?\/\*FIM TEMPORADA\*\//,()=>'/*TEMPORADA*/\n'+codigo(k=>'/_blob/'+idFoto['fotos/'+k+'.jpg'])+'/*FIM TEMPORADA*/'))}
for(const f in F){let s=fs.readFileSync(S+f+'.dc.html','utf8');
 if(f==='Main'){const h=s.match(/<helmet>\n([\s\S]*?)<\/helmet>/)[1],t=s.match(/<\/helmet>\n([\s\S]*?)<\/x-dc>/)[1].replace(/ hint-placeholder-\w+="[^"]*"/g,''),j=s.match(/data-dc-script[^>]*?>\n([\s\S]*?)<\/script>/)[1];
  fs.writeFileSync(O+'index.html',troca(`<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="robots" content="noindex">\n<link rel="icon" href="favicon.svg" type="image/svg+xml">\n<title>Início do portal | Proposta Condor Blanco</title>\n${h}</head>\n<body>\n<noscript>Esta proposta precisa de JavaScript para aparecer.</noscript>\n<div id="app"></div>\n<template id="tela">\n${t}</template>\n<script src="tela.js"></script>\n<script>\n${j.replace('const COM_ID = false','const COM_ID = true')}abrirTela(Component);\n</script>\n</body>\n</html>\n`));continue}
 const code=s.match(/data-dc-script[^>]*?>\n(class[\s\S]*?)<\/script>/)[1];
 const C=new Function('DCLogic',code+';return Component')(DCLogic);
 const vals=el=>{const c=new C();c.props={};c.state={...c.state,el};return c.renderVals()};
 const v=vals('agua');
 const fill=(t,o,p)=>t.replace(/\{\{\s*([\w.]+)\s*\}\}/g,(m,k)=>{const q=p&&k.startsWith(p+'.')?k.slice(p.length+1):k;return q in o?String(o[q]):m});
 let b=s.match(/<\/helmet>\n([\s\S]*?)<\/x-dc>/)[1],h=s.match(/<helmet>\n([\s\S]*?)<\/helmet>/)[1];
 b=b.replace(/<sc-for list="\{\{(\w+)\}\}" as="(\w+)"[^>]*>\n?([\s\S]*?)<\/sc-for>/g,(m,l,a,t)=>v[l].map((o,i)=>fill(t.replace(/ onClick="[^"]*"/,` data-luz="${i}"`),o,a)).join(''));
 b=fill(b,v);
 let js='';
 if(f==='Main'){const L=['terra','agua','ar','fogo'].map(e=>{const x=vals(e);return{frase:x.frase,apoio:x.apoio,ink:x.ink,veus:[x.escuro,x.claro,x.brasa]}});
  js=`<script>
(() => {
  const luzes = ${JSON.stringify(L,null,2).replace(/\n/g,'\n  ')};
  const topo = document.querySelector('header');
  const camadas = [...topo.querySelectorAll('.luz')]; // 4 paisagens, depois 3 véus de contraste
  const botoes = [...topo.querySelectorAll('[data-luz]')];
  const escolher = (n) => {
    const l = luzes[n];
    topo.style.color = l.ink;
    topo.querySelector('h1').textContent = l.frase;
    topo.querySelector('h1 + p').textContent = l.apoio;
    camadas.forEach((c, i) => { c.style.opacity = i < 4 ? Number(i === n) : l.veus[i - 4]; });
    botoes.forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === n));
      b.style.opacity = i === n ? 1 : 0.86;
      b.style.borderTop = (i === n ? 3 : 1) + 'px solid currentColor';
    });
  };
  botoes.forEach((b, i) => b.addEventListener('click', () => escolher(i)));
})();
</script>
`}
 let out=`<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="robots" content="noindex">\n<link rel="icon" href="favicon.svg" type="image/svg+xml">\n<title>${s.match(/<title>(.*?)<\/title>/)[1]} | Proposta Condor Blanco</title>\n${h}</head>\n<body>\n${b}${js}</body>\n</html>\n`;
 for(const k in B)out=out.split('/_blob/'+k).join(B[k]);
 for(const k in N)out=out.replace(new RegExp('\\b'+k+'\\.dc\\.html','g'),N[k]+'.html');
 if(f==='Retiro'||f==='Jornada')out=out.replace('body{margin:0}','body{margin:0 auto;width:390px;max-width:100%}');
 const bad=out.match(/\{\{|_blob|sc-for|dc\.html/g);if(bad)throw f+bad;
 fs.writeFileSync(O+N[f]+'.html',out);}

// Páginas próprias: HTML do site e tela correspondente no canvas
const blob=Object.fromEntries(Object.entries(B).map(([k,v])=>[v,'/_blob/'+k]));
const mods=Object.fromEntries(PG.map(x=>[x.slug,x.mod]));
const fonts=(a)=>`@font-face{font-family:'IM Fell English';src:url(${a}) format('woff2');font-display:swap}\n`;
const G='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap">';
fs.writeFileSync(O+'pagina.css',fonts('fontes/im-fell-english.woff2')+css);
fs.copyFileSync(__dirname+'/pagina.js',O+'pagina.js');
fs.writeFileSync(O+'favicon.svg',LG.icone);fs.copyFileSync(__dirname+'/logo.svg',O+'logo.svg');
fs.writeFileSync(O+'temporada.js','// Gerado de fonte/temporada.json\n'+troca(codigo(k=>'fotos/'+k+'.jpg')));
const ALT=fs.existsSync(__dirname+'/alturas.json')?JSON.parse(fs.readFileSync(__dirname+'/alturas.json')):{};
for(const x of PG){const l=x.lang||'pt',t=T[l],
 menu=t.menu.map(([h,n])=>`<a href="@${h}"${h===x.slug?' aria-current="page"':''}>${n}</a>`).join(''),
 corpo=`<div class="topo"><div class="casa">${LG.defs}<a class="marca" href="@inicio">${LG.logo("50px")}</a></div><nav aria-label="${t.nav}">${menu}</nav><div class="fim"><a class="so-tela" href="@${t.outra[0]}" lang="${t.outra[2]}">${t.outra[1]}</a><a class="so-tela entrar" href="Jornada.dc.html">${t.entrar}</a><details class="menu-cel"><summary>Menu</summary><div><a href="@inicio">${l==='es'?'Inicio':'Início'}</a>${menu}<a href="@equipe">${l==='es'?'Equipo':'Equipe'}</a><a href="@${t.outra[0]}" lang="${t.outra[2]}">${t.outra[1]}</a></div></details></div></div>
<main data-pagina="${x.mod}">
${x.html}
</main>
<footer class="pe"><div><span class="marca">${LG.logo("78px")}</span><p><a href="@inicio" style="display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; text-decoration: underline">${t.volta}</a></p></div><p>${t.pe}</p></footer>`;
 const site=corpo.replace(/href="@([\w-]+)(#[\w-]+)?"/g,(m,s,h='')=>s==='inicio'?`href="index.html${h}"`:(()=>{if(!mods[s])throw 'link '+s;return `href="${s}.html${h}" data-mod="${mods[s]}"`})()).replace(/Jornada\.dc\.html/g,'jornada.html');
 fs.writeFileSync(O+x.slug+'.html',`<!doctype html>\n<html lang="${l==='es'?'es':'pt-BR'}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="robots" content="noindex">\n<link rel="icon" href="favicon.svg" type="image/svg+xml">\n<title>${x.titulo} | Proposta Condor Blanco</title>\n${G}\n<link rel="stylesheet" href="pagina.css">\n</head>\n<body class="pg">\n${site}\n<script src="temporada.js"></script>\n<script src="pagina.js"></script>\n</body>\n</html>\n`);
 const dcn=Object.fromEntries(PG.map(y=>[y.slug,y.dc]));
 let tela=corpo.replace(/href="@([\w-]+)(#[\w-]+)?"/g,(m,s)=>`href="${s==='inicio'?'Main':dcn[s]}.dc.html"`).replace(/fotos\/[a-z0-9-]+\.jpg/g,f=>{if(!blob[f])throw f;return blob[f]});
 // No canvas, as abas usam o estado do componente
 if(x.abas)tela=tela.replace(/aria-selected="\w+" data-aba="(\w+)"/g,'aria-selected="{{s.$1}}" onClick="{{ir.$1}}"').replace(/id="(\w+)" aria-labelledby="aba-\w+" data-ativa="\w+"/g,(m,i)=>m.replace(/data-ativa="\w+"/,`data-ativa="{{s.${i}}}"`)).replace(/href="#(programacao|participar)"/g,'href="#ficha" onClick="{{ir.$1}}"');
 const classe=x.abas?`class Component extends DCLogic {\n  state = { aba: 'evento' };\n  renderVals() {\n    const s = {}, ir = {};\n    ${JSON.stringify(ABAS.map(a=>a[0]))}.forEach((id) => { s[id] = String(this.state.aba === id); ir[id] = () => this.setState({ aba: id }); });\n    return { s, ir };\n  }\n}`:'class Component extends DCLogic { renderVals() { return {}; } }';
 fs.writeFileSync(S+x.dc+'.dc.html',`<!doctype html>\n<html lang="${l==='es'?'es':'pt-BR'}">\n<head>\n<meta charset="utf-8">\n<title>${x.titulo}</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n${G}\n<style>\n${fonts(blob['fontes/im-fell-english.woff2'])}${css}</style>\n</helmet>\n<div class="pg">\n${tela}\n</div>\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":${ALT[x.dc]||4000}}}'>\n${classe}\n</script>\n</body>\n</html>\n`);
}
// Cada escola abre no seu elemento
let ini=fs.readFileSync(O+'index.html','utf8'),n=0;ini=ini.replace(/(class="cartao escola" href="escolas\.html)"/g,(m,a)=>a+'#'+['terra','agua','ar','fogo'][n++]+'"');fs.writeFileSync(O+'index.html',ini);
console.log('ok',PG.length,'páginas');
