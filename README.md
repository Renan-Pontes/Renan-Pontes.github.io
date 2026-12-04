# Renan Pontes — Portfólio

**https://renan-pontes.github.io** · CEO & Co-fundador @ [Request.Coffee](https://request.coffee) e Request Solutions · Ethical Hacking · Forense Digital & DFIR · OSINT · Desenvolvimento Seguro

Site pessoal bilíngue (PT/EN) com o tema do **N** (Pokémon Black & White), sem desenhar personagem
nenhum: o papel de parede de nuvens do quarto dele virou um céu de verdade, e o que boia nele são
as coisas dele.

- **O céu muda com a rolagem**: manhã no topo, tarde no meio, pôr do sol no contato e noite com
  estrelas e vaga-lumes no rodapé. São três pinturas da mesma cena (mesmo enquadramento:
  morro, viaduto, trenzinho, a roda-gigante só lá longe no horizonte) misturadas num shader WebGL,
  que ainda anima as nuvens, a grama no vento, a sombra das nuvens no morro, o sol (ou a lua) e as
  estrelas. Pinturas geradas com o gerador de imagens do ChatGPT (via Codex), em `assets/img/sky/`.
- **O Void Cube em 3D**: o quebra-cabeça que ele carrega desde criança (amarelo, sem as peças do
  centro, o mecanismo preto aparecendo; o 1º passo de uma esponja de Menger). Embaralha e resolve
  sozinho, gira arrastando, clique desliza uma camada. **Na 7ª deslizada** (primo) ele se resolve e
  mostra o cubinho com fechadura da arte conceitual, tocando os 8 primeiros primos (as notas que
  abrem o tema de batalha dele: D E G B F A E G).
- **Bauhaus** (de *Gropius*): cubo, o pingente de planeta com anel e um anel triangular.
  **Matemática**: fórmulas em giz flutuando no céu (RSA, entropia, Euler, os primos…).
- **Trenzinho** do quarto dele como barra de progresso da rolagem, no rodapé da tela.
- **Loading interativo** = o quarto do N: papel de parede de nuvens, o trem dando a volta no trilho
  conforme carrega, o cubo pra brincar, ele falando rápido demais. Ele também mede o FPS pra
  escolher a qualidade.
- Projetos em **cards** ou **lista** e o **terminal** de verdade (tenta `n`, `cubo`, `primos`).

## Desempenho

O mundo 3D (`assets/js/world.js`) escolhe um nível de qualidade (`high`, `mid`, `low`, `static`)
pela GPU (`WEBGL_debug_renderer_info`), núcleos/memória, ponteiro e o FPS medido no loading, e
**desce sozinho** se a máquina não aguentar (janelas de 2 s com a maioria dos quadros lentos).
`low` renderiza a 30 fps com menos pixels e partículas; `static` (GPU por software) só redesenha ao
rolar. Quando só o céu velado está na tela, cai pra 24 fps. Nada de `backdrop-filter` (blur em cima
de um canvas vivo era o que derrubava o FPS): os cards são opacos. Para testar um nível: `?q=0..3`.
Sem WebGL, o CSS mostra as pinturas estáticas.

HTML/CSS/JS puro, sem framework e sem rastreamento. Publicado pelo GitHub Pages direto da raiz do
repositório; só o mundo 3D tem build (`npm install && npm run build`: esbuild + three.js →
`assets/js/world.js`, já commitado).

## Seções

| # | Seção | Fonte do conteúdo |
|---|---|---|
| — | Hero: céu de manhã, Void Cube 3D, cargo, CV, cartão com foto, redes e hora local | LinkedIn |
| 01 | Sobre + terminal interativo + especialidades | LinkedIn ("Sobre") |
| 02 | Empresas: Request.Coffee (pilares, eventos, redes) e Request Solutions | request.coffee |
| 03 | Trajetória (linha do tempo com duração calculada) | LinkedIn ("Experiência") |
| 04 | Projetos (filtros + modal de detalhes) | repositórios + trabalho de clientes anonimizado |
| 05 | Stack & competências | LinkedIn ("Competências") + repositórios |
| 06 | Formação & idiomas | LinkedIn ("Formação acadêmica") |
| 07 | Artigos do LinkedIn | publicações do LinkedIn |
| 08 | GitHub ao vivo (API pública) | api.github.com |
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
assets/js/app.js        renderização, i18n, trem da rolagem, terminal
assets/js/boot.js       loading interativo (quarto do N) + medição de FPS
assets/js/world.js      mundo 3D GERADO (não edite: veja src/world)
src/world/              fonte do mundo 3D: main (qualidade, rolagem→hora do dia, interação),
                        sky (shader das 3 pinturas), cube (Void Cube), props (pingente, fórmulas…)
src/tools/              void-cube-icon.js: gera o favicon e o símbolo do logo
assets/css/style.css    tema do N, layout, trilho do trem, responsivo, escala 4K
assets/cv/              PDFs do currículo (pt / en)
assets/fonts/           Space Grotesk + JetBrains Mono (woff2, auto-hospedadas)
assets/icons/           ícones da stack (SVG)
assets/img/             foto, screenshots, og-image, ícones do app, sky/ (manhã, pôr do sol, noite)
```

## Editando o conteúdo

Quase tudo está em **`assets/js/data.js`**:

- `EXPERIENCE`: trajetória. Use `end: null` para o cargo atual; a duração ("1 ano 4 meses")
  é calculada sozinha, no mesmo formato do LinkedIn.
- `PROJECTS`: um objeto por card, com blocos `pt` e `en`.
- `EDUCATION`, `LANGUAGES`, `SPECIALTIES`, `STACK`, `TOOLS`, `SOFT`: formação e competências.
- `VENTURE`: Request.Coffee (pilares, eventos, redes). `SOLUTIONS`: Request Solutions (sem site; trabalho de cliente fica anônimo).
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
- **og-image.jpg** e ícones (`icon-*.png`, `apple-touch-icon.png`): gerados a partir do próprio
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

- Respeita `prefers-reduced-motion`: o céu ainda muda com a rolagem, mas nada se mexe sozinho.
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
