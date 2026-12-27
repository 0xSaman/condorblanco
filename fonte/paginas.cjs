// Conteúdo de cada página. Cada uma é um módulo: `mod` é o interruptor no painel; `pai`, o módulo de que ela depende.
const { bot, bots, capa, dupla, fatos, sec, duo, p, lst, passos, quatro, larga, duv, cart, veja, dias, blocos, etapas, ficha } = require('./base.cjs');
const { TEMPORADA, FOTOS, quando, quandoEvento, porData } = require('./temporada.cjs');
const EVS = porData(TEMPORADA.anos[TEMPORADA.ativa]), DC = {}, SLUG = { SomaSoul: 'soma-soul', SuryaWeek: 'surya-week', TipiDaLua: 'tipi-da-lua', BuscaDeVisao: 'busca-de-visao', Atman: 'atman' };
const pg = (e) => '@' + SLUG[e.pagina.replace('.dc.html', '')];
const posDe = (f) => FOTOS.find((x) => x[0] === f)[2];
const V_EV = Object.fromEntries(EVS.map((e) => [e.id, [pg(e), e.foto, e.nome, quandoEvento(e), posDe(e.foto)]]));
const WA = 'https://wa.me/message/KH5TM2JQBVXQI1';
const equipe = (t = 'Falar com a equipe', c = 'b1') => bot(t, '@equipe', c);
const V = {
  verao: ['@evento-de-verao', 'acampamento', 'Evento de Verão', 'Temporada ' + TEMPORADA.ativa],
  ...V_EV,
  yaikin: ['@yaikin', 'yaikin', 'Seminário Yaikin', 'A partir de 14 de fevereiro'],
  kainapi: ['@kainapi', 'tenda', 'Kainapi', 'Cerimônia da tenda de suor', '62% 40%'],
  pos: ['@pos-graduacao', 'inverno', 'Pós-graduação', 'Começa em 20 de fevereiro'],
  master: ['@masterclass', 'rio', 'Masterclass', '7 de janeiro, 19h, gratuita'],
  escolas: ['@escolas', 'pico', 'Quatro elementos', 'Terra, Água, Ar e Fogo'],
  paz: ['@sintonize', 'montanha', 'Sintonize na Paz', '15 de maio, online e gratuito'],
  news: ['@newsletter', 'mata', 'Newsletter', 'Novidades por email'],
  vip: ['@grupo-vip', 'roda', 'Grupo VIP', 'Práticas pelo WhatsApp'],
  tv: ['@tv', 'condor', 'Condor Blanco TV', 'Vídeos no YouTube', '50% 60%']
};
const lugar = duo('Onde fica e como chegar', p('A Montanha Condor Blanco tem 400 hectares de rios de geleira, cachoeiras e mata nativa, na região de Pucón, no sul do Chile.') + `<div style="margin-top: 26px">${passos([['Até Temuco', 'É o aeroporto mais próximo. Há voos saindo de Santiago.'], ['Até Pucón', 'Transfers saem do aeroporto de Temuco durante o dia. De ônibus, a viagem desde Santiago leva cerca de 10 horas.'], ['Até a Montanha', 'O check-in é em Pucón. O transporte de ida e volta entre Pucón e a Montanha está incluído.']])}</div>` + bots(bot('Ver todos os detalhes da viagem', '@evento-de-verao#viagem', 'b2')));
const conversa = (t, x) => sec(`<div class="duo"><h2>${t}</h2><div class="corpo">${p(x)}${bots(equipe())}</div></div>`, 'esc');

const viagem = [
  ['Como chego de avião?', 'Voe até Santiago e siga em voo nacional para Temuco, ou procure passagens do Brasil direto para Temuco. De lá, um transfer leva você a Pucón. Se for continuar de ônibus a partir de Santiago, prefira voos que pousem até as 20h, para alcançar os últimos horários da rodoviária.'],
  ['E de ônibus?', 'Saindo de Santiago, são cerca de 10 horas até Pucón, com várias empresas na rota.'],
  ['Preciso chegar antes?', 'A recomendação é dormir em Pucón na véspera. O ponto de encontro do check-in fica na cidade.'],
  ['O que está fora do pacote?', 'A viagem da sua cidade até Pucón e o seguro viagem, que é obrigatório.'],
  ['O que levo na mala?', 'Quem confirma a vaga recebe um guia de viagem com a lista completa. Conte com até 23 kg de bagagem.'],
  ['Posso levar minha barraca?', 'Pode, desde que ela aguente frio e chuva e tenha sobreteto. Se for comprar uma, a equipe ajuda a escolher.'],
  ['O que o Chile exige na entrada?', 'As regras mudam. Confira em chile.travel antes de comprar a passagem.']
];

// FICHAS: conteúdo das cinco abas de cada evento. O que faltar usa o texto comum a todos (COMUM).
// `lead`, `alt`, `botoes`, `duracao` e `aviso` são opcionais. O que for mudado no painel (data-ev) substitui o texto daqui.
const h = (t, ...x) => `<h2>${t}</h2>${p(...x)}`, h3 = (t) => `<h3>${t}</h3>`, pos = (t) => `<p class="pos">${t}</p>`;
const rotina = dias([['Cedo', 'Yoga, meditação, disciplina Kai ou dança, conforme a semana.'], ['Manhã', 'Café e atividades dentro e fora do domo.'], ['Tarde', 'Almoço, práticas da semana e lanche.'], ['Noite', 'Jantar e um encontro em grupo.']]);
const umDia = h3('Um dia na Montanha') + rotina, soDia = h('Um dia na Montanha', 'O ritmo de um dia comum. As atividades variam conforme o evento e o clima.') + '<div style="margin-top: 22px">' + rotina + '</div>';
const COMUM = {
  evento: h('Parte do Evento de Verão', 'Uma imersão dentro da temporada de verão da Condor Blanco, na reserva ecológica no sul do Chile. A equipe conta os detalhes e ajuda você a escolher.'),
  programacao: h('Programação em breve', 'As atividades ainda não foram divulgadas. Fale com a equipe para receber as informações assim que saírem.') + umDia,
  estadia: h('Como é ficar lá') + blocos([['Simples', 'Camping e banheiros compartilhados. Alguns domos podem ser alugados, conforme a disponibilidade.'], ['Comida', 'Cardápio ovolactovegetariano, pensado para nutrir e desintoxicar.'], ['Comunidade', 'Atividades abertas e gente de várias partes do mundo.'], ['Transporte', 'A ida e a volta entre Pucón e a Montanha estão incluídas.']]) + pos('Os valores são informados pela equipe. Seguro viagem é obrigatório.'),
  participar: h('Como participar') + etapas([['Conversa', 'Você conta o que procura e tira dúvidas com a equipe.'], ['Escolha', 'Juntos, vocês definem o evento e a hospedagem.'], ['Inscrição', 'Com a vaga confirmada, chega o guia de viagem.']]),
  chegar: h('Até a Montanha', 'A Montanha Condor Blanco tem 400 hectares de rios de geleira, cachoeiras e mata nativa, na região de Pucón, no sul do Chile.') + '<div style="margin-top: 28px">' + etapas([['Até Temuco', 'É o aeroporto mais próximo. Há voos saindo de Santiago.'], ['Até Pucón', 'Transfers saem do aeroporto de Temuco durante o dia. De ônibus, a viagem desde Santiago leva cerca de 10 horas.'], ['Até a Montanha', 'O check-in é em Pucón. O transporte de ida e volta entre Pucón e a Montanha está incluído.']]) + '</div>' + bots(bot('Ver todos os detalhes da viagem', '@evento-de-verao#viagem', 'b2'))
};
const FICHAS = {
  soma: {
    evento: h('Voltar ao simples', 'Soma Soul usa a simplicidade da natureza como ponto de partida. Práticas antigas e contemporâneas ajudam a soltar a tensão, afinar os sentidos e refazer a ligação entre corpo e alma.') + h3('No caminho') + lst(['Kainapi', 'Banhos de rio e de ervas', 'Yoga e meditação', 'Dança livre e dançaterapia', 'Caminhadas no bosque', 'Cerimônias e canto']),
    programacao: soDia
  },
  surya: {
    evento: h('Uma semana para se transformar', 'Surya Week é um mergulho para quem quer conhecer melhor o próprio potencial. Em meio à mata e às montanhas, cada elemento abre uma porta.') + '<div style="margin-top: 24px">' + blocos([['Terra', 'Corpo e vitalidade'], ['Água', 'Emoções e tribo'], ['Ar', 'Clareza e criatividade'], ['Fogo', 'Espírito e entusiasmo']], 'par') + '</div>' + h3('Quem conduz') + p('Suryavan Solar, fundador da Condor Blanco, é quem dá o curso. Ele criou o caminho dos 4 elementos com Sol Deva Nita e acompanha o grupo durante a semana.'),
    programacao: soDia
  },
  tipi: {
    evento: h('Um tempo entre mulheres', 'O Tipi da Lua é um retiro feminino, com programação própria dentro do Evento de Verão.'),
    programacao: h('Programação em breve', 'As atividades e a condução ainda não foram divulgadas. Fale com a equipe para receber as informações assim que saírem.') + umDia
  },
  busca: {
    lead: 'Também chamada de Visão do Falcão. Um rito de passagem com os quatro elementos, a montanha e você.', alt: 'Grupo reunido em uma trilha da mata, ao lado de um tipi',
    botoes: [equipe('Quero participar'), bot('Ver a programação', '#programacao', 'b2')],
    aviso: 'Há contraindicações de saúde absolutas, como epilepsia, gestação e histórico de AVC ou infarto. <a href="#participar">Ver antes de se inscrever</a>',
    evento: h('Subir para escutar', 'O rito vem do povo Lakota, que o chama de Hanblecheyapi: pedir, com todo o coração, uma visão que oriente a vida da pessoa ou da tribo. Na Condor Blanco, ele é conduzido há mais de 30 anos.', 'Quem busca passa um tempo a sós na mata, junto a uma árvore nativa, dentro de um círculo de rezos. Ninguém fica desamparado: a tribo canta, faz oferendas e cuida de um fogo que só se apaga na bênção final.', 'Há quem suba atrás de sentido, de respostas ou de silêncio. Em todos os casos, é um encontro consigo.')
      + h3('Para quem é') + lst(['Quem deseja iniciar ou honrar práticas ancestrais', 'Quem quer firmar seu propósito e seus sonhos', 'Quem procura um encontro profundo com a natureza', 'Quem já fez a busca, com família e apoio']),
    programacao: h('Dia a dia', 'Do check-in em Pucón à cerimônia de despedida.') + '<div style="margin-top: 22px">' + dias([['Dia 1', 'Check-in em Pucón, boas-vindas e jantar.'], ['Dias 2 e 3', 'Prática pela manhã e preparação dos buscadores.'], ['Dia 4', 'Kainapi, bênção e subida. Começa a busca.'], ['Dias 5 a 7', 'Busca de Visão, o dia inteiro.'], ['Dia 8', 'Descida, Kainapi, recepção no tipi e jantar de celebração.'], ['Dias 9 e 10', 'Encerramento e integração do que foi vivido.'], ['Dia 11', 'Café, despedida e volta a Pucón.']]) + '</div>',
    estadia: h('Onde você dorme') + blocos([['Camping', 'Com a sua barraca, montada segundo a orientação da equipe.'], ['Camping com barraca', 'Barraca individual já pronta quando você chega.'], ['Domo para 2', 'Compartilhado, com aquecimento e roupa de cama. Banheiro na área comum.'], ['Domo para 4', 'Compartilhado, com banheiro, aquecimento, roupa de cama e toalha.']]) + h3('O que está incluído') + lst(['10 dias de atividades', 'Quatro refeições por dia, ovolactovegetarianas', 'Transporte Pucón, Montanha, Pucón', 'Barraca para os dias de busca', 'Cerimônias, instrução e dois Kainapis', 'Banheiro compartilhado com água quente', 'Produtos de higiene biodegradáveis']) + pos('Os valores são informados pela equipe. Seguro viagem é obrigatório.'),
    participar: h('Segurança primeiro') + '<p class="nota" style="margin-top: 0"><b>Há contraindicações absolutas,</b> entre elas epilepsia, gestação e histórico de AVC ou infarto. Todos preenchem um formulário médico, e a equipe de saúde precisa liberar a participação. Se não for o momento, ela indica outra experiência.</p>' + h3('Como participar') + etapas([['Conversa', 'Você conta o que procura e tira dúvidas com a equipe.'], ['Saúde', 'Você preenche o formulário médico e espera a liberação.'], ['Preparo', 'Depois da inscrição, chega um guia para a alimentação, a hidratação, a mente e o espírito.']])
  },
  atman: {
    lead: 'Uma cabana, silêncio e o seu próprio ritmo, com orientação da equipe.', alt: 'Mata alta da montanha, com uma cabana entre as árvores',
    botoes: [equipe('Agendar entrevista'), bot('Ver as etapas', '#programacao', 'b2')], chamada: 'Agendar entrevista', duracao: '10 dias na primeira etapa, 7 deles em retiro',
    aviso: 'A vaga depende de ficha médica, entrevista e exames. <a href="#participar">Ver o que é pedido</a>',
    evento: h('A essência de cada um', 'Atman é o nome da centelha que existe em cada pessoa: o ser original, anterior a rótulos e apegos. O retiro abre espaço para reencontrar essa natureza, longe do telefone, da televisão e da rotina.', 'É para quem quer assumir um compromisso maior consigo, observar o próprio mundo interno e respirar fundo antes de seguir.')
      + h3('Quem acompanha') + p('Shamdaro vive há 13 anos na Montanha e é um dos guias do retiro. Hugo Homaidan Akynam é médico e faz parte do apoio. Suryavan Solar e Sol Deva Nita supervisionam as atividades.'),
    programacao: h('A primeira etapa, dia a dia') + dias([['Dia 1', 'Chegada, boas-vindas e instruções.'], ['Dia 2', 'Kainapi e abertura do retiro.'], ['Dia 3', 'Começam os estudos e as atividades.'], ['Dias 4 e 5', 'Prática de jejum, com acompanhamento.'], ['Dia 6', 'Prática com o elemento terra, banho de ervas e de rio, meditação.'], ['Dia 7', 'Agradecimento e partilha.'], ['Dia 8', 'Saída do retiro, caminhada e Kainapi.'], ['Dia 9', 'Partilha, oferendas e fechamento.'], ['Dia 10', 'Dia livre.'], ['Dia 11', 'Despedida e volta.']]) + pos('O clima pode mudar a ordem.')
      + h3('Cinco etapas, uma de cada vez') + dias([['7 dias', 'Primeiro contato com a solidão e a base da meditação. Elemento terra, argila e caminhadas na floresta. São 10 dias na montanha.'], ['14 dias', 'A história pessoal e as emoções. Práticas no rio, respiração e banhos de ervas.'], ['21 dias', 'A mente e seus condicionamentos. Respirações de purificação, mantras, meditação e prostrações.'], ['28 dias', 'Cerimônias, oferendas, vigília de fogo e contemplação.'], ['3 meses', 'Trabalho espiritual profundo. Exige também aprovação em entrevista.']], 'uma') + pos('Cada etapa pede que as anteriores estejam concluídas.'),
    estadia: h('Duas cabanas') + blocos([['Normal', 'Menor e mais rústica, com cama simples e estufa a lenha.'], ['Premium', 'Mais espaçosa, com estufa a gás, lareira e vista para as montanhas Peinetas.']]) + h3('Nas duas, está incluído') + lst(['10 dias na montanha, 7 deles em retiro', 'Orientação das práticas', 'Acompanhamento de especialistas', 'Hospedagem', 'Refeições e kit de itens essenciais', 'Material de estudo', 'Transporte Pucón, Montanha, Pucón']) + pos('Seguro viagem é obrigatório. A viagem até Pucón é por sua conta.'),
    participar: h('O que é pedido antes') + etapas([['Formulário', 'Ficha médica e questionário.'], ['Entrevista', 'Conversa com os instrutores.'], ['Exames', 'Os exames de sangue pedidos na entrevista.'], ['Preparo', 'Boa saúde e atenção às orientações da equipe.']]) + '<p class="pos" style="margin-top: 30px">Quer outra época do ano? A equipe combina com você as próximas temporadas.</p>'
  }
};
function paginaEvento(e, f = {}) {
  const novo = !e.pagina, varias = (e.saidas || []).length > 1, fato = (n, c, val, extra = '') => `<div data-campo="${c}"${extra}${val ? '' : ' hidden'}><dt>${n}</dt><dd data-ev="${c}">${val}</dd></div>`;
  // Foto de pessoa fica ao lado do título, sem texto por cima
  const retrato = e.foto === 'suryavan', img = `<img data-ev="foto" src="fotos/${e.foto}.jpg" alt="${retrato ? 'Suryavan Solar, de lenço e pena na mão, conversando na mata' : f.alt || ''}" style="object-position: ${posDe(e.foto)}">`;
  const n = e.inicio ? Math.round((new Date(e.fim) - new Date(e.inicio)) / 864e5) + 1 + ' dias' : '';
  const resumo = `<dl>${fato('Quando', 'quando', quandoEvento(e), ` data-uma class="toda"${varias ? ' hidden' : ''}`)}<div data-varias class="toda"${varias ? '' : ' hidden'}><dt>Datas</dt><dd><ul class="saidas" data-saidas>${(e.saidas || []).map(([a, b]) => `<li data-fim="${b}">${quando(a, b)}</li>`).join('')}</ul></dd></div>`
    + (f.duracao ? `<div class="toda"><dt>Duração</dt><dd>${f.duracao}</dd></div>` : fato('Duração', 'dias', varias ? '' : n)) + fato('Condução', 'conducao', e.conducao) + fato('Para quem', 'publico', e.publico)
    + `<div class="toda"><dt>Onde</dt><dd>Montanha Condor Blanco, Chile</dd></div></dl>${equipe(f.chamada || 'Quero participar')}` + (f.aviso ? `<p class="obs">${f.aviso}</p>` : '');
  return { slug: novo ? 'evento' : pg(e).slice(1), dc: novo ? 'Evento' : e.pagina.replace('.dc.html', ''), mod: e.id, titulo: e.nome, abas: true, html:
    `<header class="${retrato ? 'dupla' : 'capa'}">${retrato ? '' : img}<div><a class="volta" href="@evento-de-verao">Evento de Verão</a><p class="quando" data-ev="quando">${quandoEvento(e)}</p><h1 data-ev="nome" style="overflow-wrap: anywhere">${e.nome}</h1><p class="lead"${f.lead ? '' : ' data-ev="texto"'}>${f.lead || e.texto}</p>${bots(...(f.botoes || [equipe('Quero participar'), bot('Ver a programação', '#programacao', 'b2')]))}</div>${retrato ? `<figure>${img}</figure>` : ''}</header>`
    + ficha(resumo, { ...COMUM, ...f })
    + sec(`<h2 style="margin-bottom: 30px">Também no Evento de Verão</h2><div class="tres" data-temporada="outros">${EVS.filter((x) => x.id !== e.id).slice(0, 3).map((x) => cart(V_EV[x.id])).join('')}</div>`, 'med') };
}
module.exports = [
{ slug: 'kainapi', dc: 'Kainapi', mod: 'kainapi', titulo: 'Kainapi', html:
  dupla({ f: 'tenda', alt: 'Tenda de suor vermelha soltando vapor, com a fogueira das pedras na frente', pos: '55% 40%', cor: '#2b0f08', h1: 'Kainapi', lead: 'Uma tenda baixa, pedras quentes, ervas e canto. É a tenda de suor no jeito da Condor Blanco.', b: [equipe('Quero participar'), bot('Como acontece', '#como', 'b2')] })
  + duo('O que é', p('Outros povos chamam esta cerimônia de temazcal, inipi ou sweat lodge. No Kainapi, a tenda é montada segundo uma geometria sagrada, e quem entra se volta para a própria origem e para a Mãe Terra.', 'Lá dentro, o calor traz à tona medos, angústias e lembranças. O silêncio, as rezas, os aromas e as canções abrem espaço para sentir e meditar. Não se usa nenhuma substância psicoativa.'))
  + sec(`<h2 style="margin-bottom: 36px">Os elementos dentro da tenda</h2>${quatro([['Tenda', 'Escura e acolhedora, representa o ventre da Mãe Terra.'], ['Fogo e pedras', 'O fogo aquece as pedras, chamadas de anciãs por serem as moradoras mais antigas do planeta.'], ['Plantas e água', 'Ervas e água viram vapor e banham quem está na roda.'], ['Ar e calor', 'Com a respiração e o calor, a mente se aquieta e a escuta se volta para dentro.']])}`, 'esc', 'como')
  + duo('Um para cada estação', p('O Kainapi costuma marcar a virada das estações, nos solstícios e equinócios.') + `<div style="margin-top: 26px">${passos([['Outono', 'Tempo de soltar o que já secou e deixar o passado para trás.'], ['Inverno', 'Noites longas e recolhimento, para quem chega leve a um novo processo.'], ['Primavera', 'A força da vida reaparece na terra e dentro de cada um.'], ['Verão', 'Auge da luz e da expansão, e também o começo da volta para dentro.']])}</div>`)
  + duo('Onde tem nesta temporada', lst(['<b>Florianópolis, Brasil</b><br>Temporada de verão', '<b>Montanha Condor Blanco, Chile</b><br>Kainapi Fest, e cerimônias dentro do Evento de Verão'], 'um') + `<p style="margin-top: 20px">As próximas datas serão publicadas aqui pela equipe de cada país. Valores e grupos são combinados com quem convidou você ou com a equipe.</p>`, 'med')
  + sec(`<p class="nota"><b>Antes de entrar:</b> o calor é intenso. Se você está grávida, tem problema de coração ou de pressão, ou toma remédio de uso contínuo, converse com seu médico e avise a equipe.</p>`)
  + veja([V.verao, V.busca, V.atman]) },

{ slug: 'evento-de-verao', dc: 'EventoDeVerao', mod: 'verao', titulo: 'Evento de Verão', html:
  capa({ f: 'montanha', alt: 'Sol nascendo sobre a Montanha Condor Blanco', pos: '40% 60%', quando: `Temporada <span data-ano>${TEMPORADA.ativa}</span>`, h1: 'Evento de Verão', lead: 'O maior encontro da Condor Blanco: vários eventos em uma só temporada, na reserva ecológica no sul do Chile.', b: [bot('Ver a programação', '#programacao'), equipe('Agendar uma conversa', 'b2')] })
  + sec(`<h2 style="margin-bottom: 30px">Programação <span data-ano style="font-family: 'DM Sans', sans-serif; font-size: .72em; font-weight: 500">${TEMPORADA.ativa}</span></h2><div class="tres" data-temporada="cartoes" style="row-gap: 24px">${EVS.map((e) => cart(V_EV[e.id])).join('')}</div><p style="margin-top: 26px; max-width: 66ch">A programação muda a cada ano. Está em dúvida entre um evento e outro? A equipe ajuda a escolher.</p>`, 'med', 'programacao')
  + duo('Uma pausa de verdade', p('Todo verão, gente de várias partes do mundo se encontra na Montanha. Cada evento é uma imersão guiada por instrutores experientes, que junta práticas ancestrais dos 4 elementos com ferramentas atuais de autoconhecimento. O caminho foi criado por Suryavan Solar e Sol Deva Nita, fundadores da Condor Blanco, com mais de 40 anos de tradição.', 'A ideia é simples: sair do ritmo das telas e da cidade para rever prioridades, recuperar o ânimo e enxergar com clareza o próximo passo.'))
  + larga('roda', 'Roda de pessoas de mãos dadas dentro do domo', '50% 40%')
  + duo('O que você vai viver', lst(['Kainapi, a tenda de suor', 'Banhos de rio e de ervas', 'Caminhadas no bosque e até cachoeiras', 'Práticas de contato com a terra', 'Círculos de tambor e canto', 'Cerimônias e rituais', 'Yoga e meditação', 'Movimento logo cedo', 'Dança livre e dançaterapia', 'Terapia do gelo', 'Hábitos sustentáveis']) + '<p style="margin-top: 18px">As atividades variam conforme o evento e o clima.</p>')
  + duo('Um dia na Montanha', passos([['Cedo', 'Yoga, meditação, disciplina Kai ou dança, conforme a semana.'], ['Manhã', 'Café e atividades dentro e fora do domo.'], ['Tarde', 'Almoço, práticas da semana e lanche.'], ['Noite', 'Jantar e um encontro em grupo.']]), 'med')
  + sec(`<h2 style="margin-bottom: 36px">Como é ficar lá</h2>${quatro([['Simples', 'Camping e banheiros compartilhados. Alguns domos podem ser alugados, conforme a disponibilidade.'], ['Comida', 'Cardápio ovolactovegetariano, pensado para nutrir e desintoxicar.'], ['Comunidade', 'Atividades abertas e gente de várias partes do mundo.'], ['Família', 'Crianças são bem-vindas. Há vaga de participante e de acompanhante.']])}`, 'esc')
  + duo('É para você se', lst(['Quer viver a natureza em família', 'Busca equilíbrio entre vida material e espiritual', 'Sente que se desconectou de si', 'Está repensando o sentido da vida', 'Quer práticas espirituais sem dogma', 'Lidera pessoas e quer rever suas metas']))
  + sec(`<div class="duo"><div><h2>Viagem e preparo</h2><p style="margin-top: 18px">A reserva tem 400 hectares e fica na região de Pucón, no sul do Chile.</p></div><div>${duv(viagem)}</div></div>`, 'med', 'viagem')
  + conversa('Vamos conversar?', 'A inscrição começa com uma entrevista. A equipe ouve o que você procura, tira dúvidas e indica o evento.')
  + veja([V.yaikin, V.kainapi, V.escolas]) },

...EVS.filter((e) => FICHAS[e.id]).map((e) => paginaEvento(e, FICHAS[e.id])), // todos os eventos da temporada seguem o mesmo padrão
paginaEvento({ id: 'evento', nome: 'Novo evento', inicio: '', fim: '', texto: 'A descrição escrita no painel aparece aqui.', conducao: '', publico: '', foto: 'montanha' }),

{ slug: 'yaikin', dc: 'Yaikin', mod: 'yaikin', titulo: 'Seminário Yaikin', html:
  capa({ f: 'yaikin', alt: 'Círculo de pessoas com ponchos andinos sentadas na neve', pos: '50% 50%', quando: 'A partir de 14 de fevereiro de 2027', h1: 'Seminário Yaikin', lead: 'Viver, aprender e trabalhar em comunidade na Montanha Condor Blanco.', b: [bot('Ver o Yaikin no Instagram', 'https://www.instagram.com/yaikincb/'), equipe('Perguntar à equipe', 'b2')] })
  + fatos([['Começa em', '14 de fevereiro'], ['Término', 'A confirmar'], ['Onde', 'Montanha Condor Blanco, Chile'], ['Criação', 'Suryavan Solar']])
  + duo('Formar pessoas inteiras', p('O Yaikin é o treinamento de montanha da Condor Blanco. Em vez de aulas soltas, a formação acontece na convivência: estudar, caminhar, conviver e cuidar do lugar fazem parte do mesmo aprendizado.', 'É diferente do Evento de Verão e tem programação própria.'))
  + sec(quatro([['Ensinamentos', 'Conteúdo organizado em módulos.'], ['Convivência', 'A rotina compartilhada de uma comunidade.'], ['Excursões', 'Saídas pela natureza da região.'], ['Trabalho comunitário', 'Cuidado com a Montanha feito em grupo.']]), 'esc')
  + lugar + veja([V.atman, V.busca, V.escolas]) },

{ slug: 'pos-graduacao', dc: 'PosGraduacao', mod: 'pos', titulo: 'Pós-graduação em Psicologia Aplicada e Terapias Integrativas', html:
  dupla({ f: 'inverno', alt: 'Pico nevado da montanha contra o céu azul', pos: '50% 50%', volta: ['@inicio#formacao', 'Cursos'], quando: 'Turma 2027, a partir de 20 de fevereiro', h1: 'Psicologia Aplicada e Terapias Integrativas', lead: 'Pós-graduação para quem cuida de pessoas e quer enxergar além da técnica.', b: [equipe('Quero saber mais'), bot('Ver o programa', '#programa', 'b2')] })
  + fatos([['Início', '20 de fevereiro de 2027'], ['Carga', '400 horas em 12 meses'], ['Aulas', 'Online, ao vivo, a cada 15 dias, sábados, 8h30 às 18h'], ['Certificado', 'Lato sensu, Faculdade CDPI, reconhecido pelo MEC']])
  + duo('Formar o terapeuta, não só a técnica', p('Quem procura ajuda traz uma história, um corpo, relações e um contexto. A proposta da pós é ensinar a ler tudo isso em conjunto, com base científica, práticas integrativas e limites éticos claros.', 'O seu próprio desenvolvimento faz parte do currículo: antes de conduzir um processo, você o vive.'))
  + sec(`<div class="duo"><div><h2>O programa</h2><p style="margin-top: 18px">Da relação terapêutica ao seu projeto profissional.</p></div>${passos([['Base clínica', 'Escolas de psicoterapia, transferência, ética, limites e anamnese.'], ['História pessoal', 'Jung, Antroposofia, narrativa, padrões familiares e trauma.'], ['Comportamento', 'Tipos psicológicos, apego, psicopatologia básica e neurociência.'], ['Práticas integrativas', 'Os 4 elementos, corpo, vínculos, meditação e autocuidado.'], ['Arte e projeto', 'Arte como recurso terapêutico, marca pessoal e Mountain Lab.'], ['Autoliderança', 'Propósito, valores, Roda da Vida e prioridades.'], ['Artigo científico', 'Trabalho final com orientação do começo ao fim.'], ['Estágio no Chile', 'Opcional, na reserva da Condor Blanco, com custo à parte.']])}</div>`, 'esc', 'programa')
  + duo('Como se aprende', lst(['Aulas ao vivo com troca entre turma e professores', 'Estudos de caso', 'Atividades reflexivas', 'Vivências que passam pelo corpo', 'Acompanhamento docente', 'Produção de artigo científico']))
  + duo('Quem ensina', p('São 18 professores, entre clínicos, autores e pesquisadores.') + `<div style="margin-top: 22px">${lst(['Adana Omágua', 'Pedro Andrade', 'Sol Deva Nita', 'Vanessa Lamty', 'Tatiana Paranaguá', 'Sônia Gomes', 'Aline Castro', 'Glauber Loures', 'Renato Yaramo', 'Solange Silexi', 'Livia Cardoso Sinariani', 'Osvaldo Casonato Aragol', 'Mauro Press Maksuri', 'Clarissa Haddad Yakiara', 'Salvador Berga Coris', 'Waldir Correa Prata', 'Letícia Pacheco', 'Mylla Carneiro'])}</div>`, 'med')
  + sec(`<div class="duo"><h2>Dúvidas</h2>${duv([['Preciso ser psicólogo?', 'Não. Podem participar terapeutas, educadores e profissionais de saúde, RH e áreas próximas. É preciso ter diploma de graduação.'], ['Vou poder atuar como psicólogo?', 'Não. A pós amplia a sua prática, mas não substitui a graduação em Psicologia nem dá registro no CRP.'], ['Como é o trabalho final?', 'Um artigo científico, com orientação dos professores.'], ['O estágio no Chile é obrigatório?', 'Não. É opcional e pago separadamente.'], ['Quanto custa?', 'A equipe informa valores e formas de pagamento pelo WhatsApp (28) 9 9927-1133.']])}</div>`)
  + veja([V.master, V.escolas, V.verao]) },

{ slug: 'masterclass', dc: 'Masterclass', mod: 'masterclass', titulo: 'Masterclass: a mulher na segunda metade da vida', html:
  dupla({ f: 'rio', alt: 'Rio de pedras na mata da montanha', pos: '40% 50%', cor: '#175c69', volta: ['@inicio#formacao', 'Cursos'], quando: 'Quinta, 7 de janeiro de 2027, às 19h', h1: 'A mulher na segunda metade da vida', lead: 'Aula gratuita, ao vivo, para quem atende mulheres a partir dos 40 anos.', b: [bot('Fazer a inscrição oficial', 'https://longeva.condorblanco.com/'), equipe('Tirar dúvidas', 'b2')] })
  + fatos([['Quando', '7 de janeiro, 19h, horário de Brasília'], ['Onde', 'Online, pelo Zoom'], ['Valor', 'Gratuita'], ['Para quem', 'Profissionais de saúde e cuidado']])
  + duo('Três áreas, um só olhar', p('Depois dos 40, muita coisa muda ao mesmo tempo, e nem sempre os exames explicam. Nesta aula, uma terapeuta, uma psicóloga e uma médica conversam sobre essa fase e sobre o que cada área pode perceber.'))
  + duo('O que será tratado', passos([['A transição', 'O que costuma mudar nessa etapa e como isso chega ao consultório.'], ['O cuidado em equipe', 'Que profissionais fazem falta e por que um só não basta.'], ['Para começar', 'Ferramentas práticas para reconhecer essa fase.']]), 'esc')
  + duo('Quem conduz', passos([['Sol Deva Nita', 'Psicoterapeuta e cofundadora da Condor Blanco.'], ['Vanessa Lamty', 'Psicóloga clínica, com mais de 20 anos de atendimento.'], ['Solange Silexi', 'Médica com pós em Acupuntura e instrutora de meditação.']]))
  + duo('Esta aula é para', lst(['Psicólogas e terapeutas', 'Médicas e enfermeiras', 'Nutricionistas', 'Fisioterapeutas', 'Profissionais de educação física']) + '<p style="margin-top: 18px">O conteúdo é dirigido a profissionais. Não é uma aula para pacientes.</p>', 'med')
  + sec(`<div class="duo"><h2>Dúvidas</h2>${duv([['Como recebo o link?', 'Por email e WhatsApp, depois da inscrição e nos lembretes da semana da aula.'], ['O que é a LONGEVA?', 'Uma nova pós-graduação da Condor Blanco sobre a mulher nessa fase da vida. Ela será lançada durante a aula.'], ['O que é a lista VIP?', 'Quem se inscreve entra na lista, recebe as novidades da LONGEVA e tem prioridade na matrícula. Não há obrigação de se matricular.'], ['Preciso assistir ao vivo?', 'Para conhecer as condições especiais de matrícula, sim. Elas são apresentadas na aula e valem até as 23h59 do mesmo dia.']])}</div>`)
  + veja([V.pos, V.paz, V.soma]) },

{ slug: 'escolas', dc: 'Escolas', mod: 'escolas', titulo: 'Os quatro elementos', html:
  capa({ f: 'pico', alt: 'Pico da montanha com neve e mata em tons de terra', pos: '50% 35%', h1: 'Os quatro elementos', lead: 'Terra, Água, Ar e Fogo. Cada um cuida de uma parte da vida e aponta um jeito de começar.' })
  + [['terra', 'tipi-outono', 'Terra', 'Prosperidade e corpo', 'Disciplina, estabilidade, vitalidade e persistência.', 'Cuide do corpo, da comida, da saúde, do trabalho e do dinheiro.', 'Os resultados vêm com menos esforço, e você sente saúde e energia.', 'background: #7c4f22; color: #fff', 'Tipi entre folhas de outono', '70% 50%'],
     ['agua', 'rio', 'Água', 'Felicidade e emoções', 'Tribo, serenidade, fluidez, pertencimento e satisfação.', 'Pratique aceitação, entrega, companheirismo e compaixão.', 'Você reconhece o que sente, e as relações em casa e no trabalho ficam mais leves.', 'background: #175c69; color: #fff', 'Rio de pedras na mata', '40% 50%'],
     ['ar', 'inverno', 'Ar', 'Consciência e mente', 'Ensinamento, flexibilidade, sabedoria e criatividade.', 'Estude, leia, ensine e questione os próprios pensamentos.', 'A mente fica clara para planejar, avaliar e criar soluções.', 'background: #3f6073; color: #fff', 'Pico nevado contra o céu azul', '50% 50%'],
     ['fogo', 'condor', 'Fogo', 'Liberdade e espírito', 'Legado, meditação, transcendência e transmissão.', 'Sirva com consciência, lidere e confie em si.', 'Entusiasmo e alegria aparecem, e a sua presença inspira.', 'background: #9a3415; color: #fff', 'Fogueira atrás da silhueta de um condor de madeira', '50% 60%']]
    .map(([id, f, n, tema, val, dia, eq, cor, alt, pos], i) => `<section class="escola" id="${id}" style="${cor}"><div class="f"${i % 2 ? ' style="order: 0"' : ''}><img src="fotos/${f}.jpg" alt="${alt}" style="object-position: ${pos}"></div><div class="t"><h2>${n}</h2><p style="font-size: 21px; font-weight: 600">${tema}</p><p>${val}</p><h3 style="margin: 28px 0 6px; font-size: 26px">No dia a dia</h3><p>${dia}</p><h3 style="margin: 22px 0 6px; font-size: 26px">Em equilíbrio</h3><p>${eq}</p></div></section>`).join('')
  + conversa('Qual elemento chama você?', 'Conte à equipe o que está vivendo. Ela indica por onde começar.')
  + veja([V.verao, V.pos, V.paz]) },

{ slug: 'sintonize', dc: 'Sintonize', mod: 'sintonize', titulo: 'Sintonize na Paz', html:
  capa({ f: 'montanha', alt: 'Sol nascendo sobre a montanha', pos: '10% 50%', quando: 'Sábado, 15 de maio de 2027', h1: 'Sintonize na Paz', lead: 'Uma meditação pela paz mundial, online e gratuita, com gente de mais de 30 países.', b: [bot('Fazer o cadastro oficial', 'https://sintonize.condorblanco.com/'), bot('Ver os horários', '#horarios', 'b2')] })
  + duo('Um dia, muita gente, a mesma intenção', p('O movimento foi criado por Suryavan Solar e Sol Deva Nita e acontece três vezes por ano, em datas importantes para o planeta. Cada pessoa medita de onde estiver.', 'Não é preciso ter experiência nem seguir uma religião. A recomendação é participar a partir dos 6 anos.'))
  + sec(`<div class="duo"><div><h2>Transmissão ao vivo</h2><p style="margin-top: 18px">Pelo YouTube, em três idiomas. Horário de Brasília.</p></div>${passos([['8h30', 'Português'], ['10h', 'Espanhol'], ['12h', 'Inglês']])}</div>`, 'esc', 'horarios')
  + duo('Como participar', passos([['1. Cadastro', 'Ele vale para uma edição. A cada nova data, você confirma a presença.'], ['2. Email', 'Você recebe os horários e os links.'], ['3. Meditação', 'Ao vivo com o grupo ou com a gravação, na hora que preferir naquele dia.']]) + '<p style="margin-top: 18px">As gravações saem em português, espanhol, inglês, italiano, alemão e francês.</p>')
  + duo('Edições anteriores', lst([['Novembro de 2026', 'PLS0-Jog_pRrI'], ['Agosto de 2026', 'PLHITuwkRC9ZU'], ['Abril de 2026', 'PLSPHjjfiRiVnwZhYXlL0a2blw0FweQWrH'], ['Novembro de 2025', 'PLSPHjjfiRiVmP58DbeWEjC6FAY0G4ZbbL'], ['Julho de 2025', 'PLSPHjjfiRiVlKfBmw5woU9XwTCN1TShIn'], ['Abril de 2025', 'PLSPHjjfiRiVk02fAmIOsoxbY3s7z4HwpC']].map(([n, id]) => `<a href="https://www.youtube.com/playlist?list=${id}" style="display: block; font-weight: 600">${n}</a>`)))
  + veja([V.tv, V.vip, V.news]) },

{ slug: 'newsletter', dc: 'Newsletter', mod: 'newsletter', titulo: 'Newsletter', html:
  dupla({ f: 'mata', alt: 'Trilha na mata da montanha', pos: '50% 60%', h1: 'Novidades por email', lead: 'Receba as próximas datas e conte quais retiros interessam a você.', b: [bot('Fazer o cadastro oficial', 'https://condorblanco.com/newsletter-ptbr')] })
  + duo('Como funciona', passos([['Seus dados', 'Nome e email.'], ['Seus interesses', 'Soma Soul, Surya Week, Busca de Visão, Atman ou Retiro Essencial.'], ['Suas regras', 'As preferências podem ser mudadas em qualquer mensagem recebida.']]) + '<p style="margin-top: 18px">Por enquanto, o cadastro é feito na página oficial. No portal pronto, ele ficará aqui.</p>')
  + veja([V.vip, V.tv, V.paz]) },

{ slug: 'grupo-vip', dc: 'GrupoVip', mod: 'vip', titulo: 'Grupo VIP', html:
  dupla({ f: 'roda', alt: 'Roda de pessoas de mãos dadas', pos: '50% 40%', h1: 'Grupo VIP', lead: 'Práticas e aulas online, com avisos direto no seu WhatsApp.', b: [bot('Entrar no grupo', 'https://chat.whatsapp.com/Gm5ObmMU4ZCFciKecLclm5')] })
  + duo('Antes de entrar', p('O grupo é da Condor Blanco e funciona no WhatsApp. Ao entrar, seu número fica visível para os participantes.', 'Se preferir falar em particular, procure a equipe.') + bots(equipe('Falar com a equipe', 'b3')))
  + veja([V.paz, V.news, V.tv]) },

{ slug: 'tv', dc: 'TV', mod: 'tv', titulo: 'Condor Blanco TV', html:
  dupla({ f: 'condor', alt: 'Fogueira atrás da silhueta de um condor de madeira', pos: '50% 60%', cor: '#2b0f08', h1: 'Condor Blanco TV', lead: 'Vídeos, ensinamentos e meditações no canal do YouTube.', b: [bot('Abrir o canal', 'https://www.youtube.com/CondorBlancoTVoficial')] })
  + duo('Para começar', p('As edições do Sintonize na Paz ficam gravadas, em vários idiomas. Escolha uma e medite quando quiser.') + bots(bot('Ver as edições gravadas', '@sintonize', 'b3')))
  + veja([V.paz, V.vip, V.escolas]) },

{ slug: 'equipe', dc: 'Equipe', mod: 'equipe', titulo: 'Fale com a equipe', html:
  dupla({ f: 'acampamento', alt: 'Acampamento da montanha ao anoitecer', pos: '30% 60%', h1: 'Fale com a equipe', lead: 'Conte o que você procura. Uma pessoa responde e ajuda a escolher.', b: [bot('Conversar no WhatsApp', WA)] })
  + duo('Outros contatos', passos([['Retiros e eventos', 'WhatsApp (11) 97734-7535<br><a href="mailto:eventos@condorblanco.com" style="font-weight: 600">eventos@condorblanco.com</a>'], ['Pós e masterclass', 'WhatsApp (28) 9 9927-1133<br><a href="mailto:comercial@condorblanco.com" style="font-weight: 600">comercial@condorblanco.com</a>'], ['Sintonize na Paz', '<a href="mailto:tune@condorblanco.com" style="font-weight: 600">tune@condorblanco.com</a>'], ['Escritório no Brasil', 'Avenida Anápolis, 100, Bethaville, Barueri, SP'], ['Instagram', '<a href="https://www.instagram.com/condorblancooficial/" style="font-weight: 600">@condorblancooficial</a>']]))
  + veja([V.verao, V.pos, V.kainapi], 'Talvez você procure') },

{ slug: 'verano', dc: 'Verano', mod: 'espanhol', pai: 'verao', lang: 'es', titulo: 'Evento de Verano', html:
  capa({ f: 'montanha', alt: 'Amanecer sobre la Montaña Condor Blanco', pos: '40% 60%', volta: ['@inicio', 'Inicio'], quando: `Temporada <span data-ano>${TEMPORADA.ativa}</span>`, h1: 'Evento de Verano', lead: 'El mayor encuentro de Condor Blanco: varios eventos en una sola temporada, en la reserva ecológica en el sur de Chile.', b: [bot('Ver el programa', '#opciones'), bot('Hablar con el equipo', WA, 'b2')] })
  + duo('Una pausa de verdad', p('Son inmersiones guiadas por instructores de varios países. Unen prácticas ancestrales de los 4 elementos con herramientas actuales de autoconocimiento, en un camino creado por Suryavan Solar y Sol Deva Nita, con más de 40 años de tradición.', 'La idea es sencilla: dejar por unos días las pantallas y la ciudad, recuperar el ánimo y ver con claridad el próximo paso.'))
  + sec(`<div class="duo"><div><h2>Elige tu experiencia</h2><p style="margin-top: 18px">Las páginas de cada evento están por ahora en portugués.</p></div><ol class="passos" data-temporada="es">${EVS.map((e) => `<li><b><a href="${pg(e)}">${e.nome}</a></b><span>${quandoEvento(e, false, 'es')}. ${e.texto_es || ''}</span></li>`).join('')}</ol></div>`, 'esc', 'opciones')
  + duo('También en la Montaña', passos([['<a href="@yaikin">Seminario Yaikin</a>', 'Desde el 14 de febrero. Vida y aprendizaje en comunidad.']]))
  + duo('Qué vas a vivir', lst(['Kainapi, la tienda de sudor', 'Baños de río y de hierbas', 'Caminatas por el bosque y cascadas', 'Círculos de tambor y canto', 'Yoga y meditación', 'Danza libre', 'Ceremonias', 'Terapia de hielo']) + '<p style="margin-top: 18px">El programa puede cambiar según el clima.</p>')
  + sec(`<h2 style="margin-bottom: 36px">Cómo es quedarse</h2>${quatro([['Simple', 'Camping y baños compartidos. Algunos domos se pueden arrendar, según disponibilidad.'], ['Comida', 'Menú ovolactovegetariano.'], ['Comunidad', 'Gente de muchas partes del mundo.'], ['Familia', 'Los niños son bienvenidos, con opción de acompañante.']])}`, 'med')
  + duo('Cómo llegar', passos([['A Temuco', 'Es el aeropuerto más cercano. Hay vuelos desde Santiago.'], ['A Pucón', 'Traslados durante todo el día desde el aeropuerto. En bus desde Santiago son unas 10 horas.'], ['A la Montaña', 'El check-in es en Pucón, y desde allí el transporte está incluido. Conviene llegar un día antes.']]) + '<p style="margin-top: 18px">El seguro de viaje es obligatorio.</p>') }
];
