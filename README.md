# Portal Condor Blanco

Proposta de design para um portal de eventos, retiros e cursos. **Não é o site oficial da Condor Blanco** ([condorblanco.com](https://www.condorblanco.com)).

## Ver as telas

Baixe o repositório e abra `design/index.html` no navegador. Não precisa instalar nada.

| Arquivo | Tela |
|---|---|
| `design/index.html` | Página inicial, montada por módulos. O botão "Módulos" abre o painel para ligar, desligar e criar |
| `design/retiro.html` | Página de um retiro, no celular |
| `design/jornada.html` | Área do aluno, no celular |
| `design/guia-visual.html` | Cores, letras, cartões e botões |

## Situação

Direção visual em avaliação. Ainda não há aplicação, login, banco de dados nem envio de informações.

## Conteúdo

- Programas e datas vêm das páginas públicas da Condor Blanco, conferidas em 25/12/2026. Os botões levam às páginas oficiais.
- `design/dados/eventos.json` reúne eventos, programas e canais, com a fonte de cada item e o que falta confirmar. As telas ainda não leem esse arquivo: ao mudar um dado, atualize os dois.
- As escolhas do painel ficam só no navegador de quem usa. `design/tela.js` é o motor que redesenha a página.
- A aluna e a situação das inscrições são fictícias.
- As paisagens foram criadas para este projeto. O nome no topo é provisório e não é o logo da organização.
- Letras: IM Fell English (licença em `design/fontes`) e DM Sans, carregada do Google Fonts.
