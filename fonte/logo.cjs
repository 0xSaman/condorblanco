// Logo da Condor Blanco, vetorizada de fonte/logo.svg. A cor vem de quem a usa (currentColor).
const fs = require('fs');
const svg = fs.readFileSync(__dirname + '/logo.svg', 'utf8'), d = (id) => svg.match(new RegExp('id="' + id + '" d="([^"]+)"'))[1];
const OURO = '#e0c083', CAIXA = svg.match(/viewBox="([^"]+)"/)[1];
// Desenho guardado uma vez por página; cada uso aponta para ele
const defs = `<svg id="logo-desenho" width="0" height="0" aria-hidden="true" style="position: absolute"><symbol id="cb-logo" viewBox="${CAIXA}"><path fill="currentColor" fill-rule="evenodd" d="${d('simbolo')}${d('nome')}"></path></symbol></svg>`;
const logo = (altura, estilo = '') => `<svg class="logo" viewBox="${CAIXA}" role="img" aria-label="Condor Blanco" style="display: block; height: ${altura}; width: auto; aspect-ratio: ${CAIXA.split(' ').slice(2).join(' / ')}${estilo}"><use href="#cb-logo"></use></svg>`;
const icone = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect width="1000" height="1000" rx="190" fill="#17281f"/><path transform="translate(62.5 424.500)" fill="${OURO}" fill-rule="evenodd" d="${d('simbolo')}"/></svg>`;
module.exports = { defs, logo, icone, OURO };
