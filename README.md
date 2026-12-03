# Renan Pontes — Portfólio

**https://renan-pontes.github.io** · CEO & Co-fundador @ [Request.Coffee](https://request.coffee) · Ethical Hacking · Forense Digital & DFIR · OSINT · Desenvolvimento Seguro

Site pessoal bilíngue (PT/EN) com duas formas, inspiradas em Pokémon Black & White:
a do **N** (branco e verde) e a do **Zoroark** (preto e vermelho). Toda a arte é original
(raposa, roda-gigante, juba); nada de sprite ou artwork oficial.

- **Ilusão**: na primeira visita o site abre como N e a ilusão cai pro Zoroark. O botão de raposa
  no menu troca a forma com uma revelação circular a partir do clique (View Transitions).
- **Lente** no topo: o mouse abre um círculo que mostra a outra forma por baixo (no celular, tocar
  na foto troca a forma).
- **Seções invertidas** (`data-flip`: Request.Coffee e Contato) sempre aparecem na forma oposta,
  então a página alterna entre N e Zoroark rolando.
- Projetos em **cards** ou **lista** (na lista, o preview segue o cursor) e o **terminal** de
  verdade, com `zorua`, `zoroark` e `n` pra trocar a forma.

Cores ficam em `assets/css/style.css`, nos blocos `[data-theme="zoroark"]` e `[data-theme="n"]`.

HTML/CSS/JS puro: sem framework, sem build, sem rastreamento. Publicado pelo GitHub Pages
direto da raiz do repositório.

## Seções

| # | Seção | Fonte do conteúdo |
|---|---|---|
| — | Hero: foto com roda-gigante/juba, lente da ilusão, cargo, CV, redes, hora local | LinkedIn |
| 01 | Sobre + terminal interativo + especialidades | LinkedIn ("Sobre") |
| 02 | Request.Coffee: pilares, eventos, redes | request.coffee |
| 03 | Trajetória (linha do tempo com duração calculada) | LinkedIn ("Experiência") |
| 04 | Projetos (filtros + modal de detalhes) | repositórios + trabalho de clientes anonimizado |
| 05 | Stack & competências | LinkedIn ("Competências") + repositórios |
| 06 | Formação & idiomas | LinkedIn ("Formação acadêmica") |
| 07 | Artigos do LinkedIn | publicações do LinkedIn |
| 08 | GitHub ao vivo (API pública) + snake roxa | api.github.com |
| 09 | Fora do terminal | Instagram / perfil do GitHub |
| 10 | Contato (formulário que abre o e-mail) | — |

Também: `cv.html` (currículo imprimível, PT/EN), PDFs em `assets/cv/`, `404.html` temática,
Open Graph/Twitter card, JSON-LD (`Person`), `sitemap.xml`, `robots.txt` e manifest.

## Estrutura

```
index.html              marcação das seções + SEO
cv.html                 currículo imprimível (lê o mesmo data.js)
404.html                página de erro do GitHub Pages
assets/js/data.js       TODO o conteúdo, em PT e EN  ← edite aqui
assets/js/app.js        renderização, i18n, formas N/Zoroark, lente, terminal
assets/css/style.css    as duas formas, layout, animações, responsivo
assets/cv/              PDFs do currículo (pt / en)
assets/fonts/           Space Grotesk + JetBrains Mono (woff2, auto-hospedadas)
assets/icons/           ícones da stack (SVG)
assets/img/             foto, screenshots, og-image, ícones do app
```

## Editando o conteúdo

Quase tudo está em **`assets/js/data.js`**:

- `EXPERIENCE`: trajetória. Use `end: null` para o cargo atual; a duração ("1 ano 4 meses")
  é calculada sozinha, no mesmo formato do LinkedIn.
- `PROJECTS`: um objeto por card, com blocos `pt` e `en`.
- `EDUCATION`, `LANGUAGES`, `SPECIALTIES`, `STACK`, `TOOLS`, `SOFT`: formação e competências.
- `VENTURE`: Request.Coffee (pilares, eventos, redes).
- `POSTS`: artigos do LinkedIn. `HOBBIES`: "Fora do terminal".
- `SOCIAL` / `SITE`: links, e-mail e caminhos dos PDFs.
- `I18N`: todos os textos fixos da interface, nos dois idiomas.

### Adicionando um projeto

```js
{
  id: 'meu-projeto',
  cat: 'security',          // security | enterprise | ai | web
  art: 'radar',             // radar | wave | graph | grid | flow | stack | shield | terminal
  hue: 276,                 // 0–360; mantenha entre ~240 e ~330 para ficar no roxo
  private: true,            // true → selo "Confidencial", sem links
  repo: 'NomeDoRepo',       // só projetos públicos → github.com/Renan-Pontes/NomeDoRepo
  live: 'https://…',        // opcional → selo verde "No ar"
  image: 'assets/img/x.jpg',// opcional → substitui a arte animada (1000×563, JPEG, < ~60 KB)
  featured: true,           // vai para o topo da grade, com a borda animada
  tags: ['TypeScript', 'Node.js'],
  pt: { title: '', kicker: '', desc: '', points: ['', '', ''] },
  en: { title: '', kicker: '', desc: '', points: ['', '', ''] }
}
```

Cada projeto tem link direto: `https://renan-pontes.github.io/#p/<id>` abre o modal dele.

### Currículo (PDF)

`cv.html` monta o currículo a partir do `data.js`. Depois de editar o conteúdo, gere os PDFs
de novo: abra `cv.html?lang=pt` (e `?lang=en`), `Ctrl+P` → **Salvar como PDF**, com
"Gráficos de fundo" ligado, e salve por cima de `assets/cv/renan-pontes-cv-pt.pdf` /
`-en.pdf`.

### Terminal

O terminal da seção "Sobre" aceita comandos de verdade (`help`, `whoami`, `projects`,
`goto contato`, `lang en`, `cv`…). `/` ou `Ctrl+K` levam até ele de qualquer ponto da página.
E, como bom portfólio de quem faz CTF, tem uma flag escondida.

## Imagens: de onde vieram

- **renan.jpg**: foto de perfil do LinkedIn, recortada em círculo.
- **sabado-games.jpg**: capturada com Chrome headless em sabadogames.app e recortada em 16:9,
  sem retoque.
- **mtg-deckbuilder.jpg, rpg-dd5e.jpg, spritesheet.jpg**: capturadas com Playwright a partir
  dos projetos rodando. No spritesheet o backend de IA não estava rodando, então os avisos de
  "servidor indisponível" foram ocultados antes da captura. No RPG, o banner de "backend
  offline" foi ocultado. A interface em si é real.
- **og-image.png** e ícones (`icon-*.png`, `apple-touch-icon.png`): gerados a partir do próprio
  tema do site.

### Screenshots de clientes: regra de anonimização

Sistemas de clientes aparecem, mas cada ocorrência do nome do cliente é trocada por um bloco
(`███`) no DOM antes da captura. Só telas de entrada/login são capturadas, então nenhum dado
operacional aparece. `ops-hub.jpg`, `fraud-portal.jpg`, `field-dashboard.jpg` e
`hiring-portal.jpg` foram feitas assim e revisadas quadro a quadro.

Ao adicionar uma nova: anonimize primeiro e confira o resultado. Nunca capture uma tela atrás
de autenticação.

## Confidencialidade

Trabalho de clientes e privado é anonimizado de propósito: sem nome de cliente, sem nome de
repositório, sem link, sem dado real. Os cards descrevem o problema, a stack e o resultado.
Mantenha assim.

## Cache depois do deploy

Os links de CSS/JS levam `?v=<versão>` (em `index.html`, `404.html` e `cv.html`). Ao mudar CSS ou JS,
troque esse valor (o hash curto do commit serve), senão quem já visitou pode ver o HTML novo com o
CSS antigo por até 10 minutos.

## Visualizar localmente

```bash
python -m http.server 8000
# → http://localhost:8000
```

## Acessibilidade e desempenho

- Respeita `prefers-reduced-motion`: sem abertura automática, sem lente e sem animação; o botão troca a forma na hora.
- Link "pular para o conteúdo", foco visível, `aria-*` nos controles, modal com `<dialog>`.
- Fontes auto-hospedadas (sem Google Fonts em produção), ícones locais, imagens com `lazy`.
- Únicas requisições externas: a API pública do GitHub (seção 08, com cache na sessão e
  conteúdo de reserva se falhar) e a imagem da snake gerada pelo
  [repositório do perfil](https://github.com/Renan-Pontes/Renan-Pontes).
- Sem analytics, sem cookies.

## Créditos

Fontes [Space Grotesk](https://github.com/floriankarsten/space-grotesk) e
[JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) (SIL OFL 1.1). Ícones da stack de
[skillicons.dev](https://github.com/tandpfun/skill-icons) (MIT).
