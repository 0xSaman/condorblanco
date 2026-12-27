# Portal Condor Blanco

Proposta de design para um portal de eventos, retiros e cursos. **Não é o site oficial da Condor Blanco** ([condorblanco.com](https://www.condorblanco.com)).

## Ver as telas

Baixe o repositório e abra `design/index.html` no navegador. Não precisa instalar nada.

Na Vercel, `vercel.json` publica a pasta `design/` como raiz do site. Deixe **Root Directory** vazio nas configurações do projeto.

| Arquivo | Tela |
|---|---|
| `design/index.html` | Página inicial, montada por módulos. O botão "Módulos", no canto da tela, abre o painel para ligar, desligar e criar |
| `design/kainapi.html`, `evento-de-verao`, `soma-soul`, `surya-week`, `tipi-da-lua`, `busca-de-visao`, `yaikin`, `atman`, `pos-graduacao`, `masterclass`, `escolas`, `sintonize`, `newsletter`, `grupo-vip`, `tv`, `equipe`, `verano`, `evento` (modelo dos eventos criados no painel) | Páginas próprias. Cada uma é um módulo: desligado no painel, a página sai do ar e os links para ela somem |
| `design/retiro.html` | Página de um retiro, no celular |
| `design/jornada.html` | Área do aluno, no celular |
| `design/guia-visual.html` | Cores, letras, cartões e botões |

## Editar

Os textos ficam em `fonte/paginas.cjs` e as telas em `fonte/telas`. Depois de mudar, rode `node fonte/montar.cjs` para gerar a pasta `design/`.

### Evento de Verão

É o evento principal, com uma programação diferente a cada ano. No painel "Módulos" dá para criar a temporada, trazer os eventos do ano anterior e adicionar, editar, desligar ou remover cada um. Um evento pode ter várias datas.

Todas as páginas de evento seguem o mesmo padrão: um quadro de resumo e cinco abas (O evento, Programação, Estadia, Participar, Como chegar). O texto de cada uma fica em `FICHAS`, em `fonte/paginas.cjs`; o que faltar usa o texto comum (`COMUM`). O endereço guarda a aba aberta, por exemplo `/atman#estadia`.

 Na demonstração, essas mudanças ficam só no navegador de quem faz.

Para mudar o que todos veem, edite `fonte/temporada.json`, aumente o número em `"v"`, marque os eventos novos com `"desde"` igual a esse número e rode `node fonte/montar.cjs`.

## Situação

Direção visual em avaliação. Ainda não há aplicação, login, banco de dados nem envio de informações.

## Conteúdo

- Programas e datas vêm das páginas públicas da Condor Blanco, conferidas em 25/12/2026. Os textos foram reescritos para esta proposta. Inscrições, cadastros e grupos continuam nos canais oficiais.
- `design/dados/eventos.json` reúne eventos, programas e canais, com a fonte de cada item e o que falta confirmar. As telas ainda não leem esse arquivo: ao mudar um dado, atualize os dois.
- As escolhas do painel ficam só no navegador de quem usa. `design/tela.js` é o motor que redesenha a página.
- A aluna e a situação das inscrições são fictícias.
- As fotos em `design/fotos` vêm das páginas e dos perfis oficiais da Condor Blanco (condorblanco.com e @yaikincb) e pertencem à organização e aos seus fotógrafos. Estão aqui só para avaliar a proposta: o uso no ar depende de autorização, com os arquivos originais. A capa teve um reflexo de lente removido.
- A página fala em países. Uma cidade só aparece se tiver Kainapi na temporada.
- A logo pertence à Condor Blanco e foi vetorizada a partir da imagem recebida do responsável pela proposta. O desenho fica em `fonte/logo.svg`, em uma cor só. A cor muda no painel, em "Cor da logo".
- Letras: IM Fell English (licença em `design/fontes`) e DM Sans, carregada do Google Fonts.
