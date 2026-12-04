/* ============================================================================
   data.js — content layer
   ----------------------------------------------------------------------------
   Everything you would normally edit lives here, in Portuguese (pt) and
   English (en). index.html, cv.html and 404.html all read from this file.

   Sources: LinkedIn (/in/repontes), request.coffee, the GitHub profile
   README (github.com/Renan-Pontes) and the public repositories.

   PRIVATE / CLIENT WORK is anonymised on purpose: no client name, no repo
   name, no link, no real data. Keep it that way when adding entries.
   ========================================================================== */

const SITE = {
  name: 'Renan Pontes',
  url: 'https://renan-pontes.github.io',
  email: 'pontesrenan357@gmail.com',
  github: 'Renan-Pontes',
  location: 'São Paulo, Brasil',
  cv: { pt: 'assets/cv/renan-pontes-cv-pt.pdf', en: 'assets/cv/renan-pontes-cv-en.pdf' }
};

/* Social links. `icon` maps to an inline SVG in app.js (ICONS). */
const SOCIAL = [
  { id: 'linkedin',  label: 'LinkedIn',       handle: '/in/repontes',        url: 'https://www.linkedin.com/in/repontes/' },
  { id: 'github',    label: 'GitHub',         handle: '@Renan-Pontes',       url: 'https://github.com/Renan-Pontes' },
  { id: 'coffee',    label: 'Request.Coffee', handle: 'request.coffee',      url: 'https://request.coffee' },
  { id: 'instagram', label: 'Instagram',      handle: '@renan.pontes',       url: 'https://www.instagram.com/renan.pontes/' },
  { id: 'youtube',   label: 'YouTube',        handle: 'Renan Pontes',        url: 'https://www.youtube.com/channel/UCYScuuI3Ov2-TOJLleph9eA' },
  { id: 'tiktok',    label: 'TikTok',         handle: '@hackyrinth',         url: 'https://www.tiktok.com/@hackyrinth' },
  { id: 'mail',      label: 'E-mail',         handle: 'pontesrenan357@gmail.com', url: 'mailto:pontesrenan357@gmail.com' }
];

/* ───────────────────────── Request.Coffee ───────────────────────── */

const VENTURE = {
  name: 'Request.Coffee',
  url: 'https://request.coffee',
  logo: 'assets/img/LogoNB.png',
  pillars: [
    {
      icon: 'terminal', hue: 268,
      pt: { t: 'Request Labs', d: 'Laboratório de CTF com cenário real pra treinar ataque e defesa. A plataforma é nossa, com patente depositada.', tag: 'Patente BR 10 2025 020197 6' },
      en: { t: 'Request Labs', d: 'CTF labs built on real scenarios to practise attack and defence. Our own platform, patent filed.', tag: 'Patent BR 10 2025 020197 6' }
    },
    {
      icon: 'shield', hue: 292,
      pt: { t: 'Treinamentos', d: 'Ethical Hacking, Pentest e Defensive Coding, com prática no laboratório.', tag: 'Ethical Hacking · Defensive Coding' },
      en: { t: 'Training', d: 'Ethical Hacking, Pentesting and Defensive Coding, practised in the lab.', tag: 'Ethical Hacking · Defensive Coding' }
    },
    {
      icon: 'users', hue: 318,
      pt: { t: 'Comunidade & Eventos', d: 'Imersões e encontros com SENAI, C-Levels e Mulheres em Tech.', tag: 'SENAI · Layers · CISO' },
      en: { t: 'Community & Events', d: 'Hands-on immersions and meetups with SENAI, C-Levels and Women in Tech.', tag: 'SENAI · Layers · CISO' }
    },
    {
      icon: 'cap', hue: 250,
      pt: { t: 'Academy & CrackerRank', d: 'Trilha de cursos e uma plataforma de desafios. Ainda em construção.', tag: 'Em desenvolvimento' },
      en: { t: 'Academy & CrackerRank', d: 'Structured cybersecurity training and a challenge-and-competition platform.', tag: 'In development' }
    }
  ],
  events: [
    { date: '2025-09-25', url: 'https://www.linkedin.com/posts/request-coffee_senai-requestlabs-ciberseguranaexa-activity-7377445486254886913-A6FP', pt: { t: 'Imersão Request Labs no SENAI', d: 'CTF, palestras e prática, com o prof. Tiago Demay.' }, en: { t: 'Request Labs immersion at SENAI', d: 'CTF, talks and practice, with Prof. Tiago Demay.' } },
    { date: '2026-05-07', pt: { t: 'Técnicos e Experts em Tecnologia', d: 'Encontro para profissionais técnicos e especialistas.' }, en: { t: 'Technical Experts meetup', d: 'A session for technical professionals and specialists.' } },
    { date: '2026-05-14', pt: { t: 'C-Levels em Geral', d: 'Lideranças executivas discutindo risco cibernético.' }, en: { t: 'C-Levels', d: 'Executive leadership discussing cyber risk.' } },
    { date: '2026-05-15', pt: { t: 'C-Levels: Mulheres em Tech', d: 'Lideranças femininas no setor de tecnologia.' }, en: { t: 'C-Levels: Women in Tech', d: 'Women leaders in the technology sector.' } },
    { date: '2026-09-28', pt: { t: 'Imersão Request no SENAI', d: 'Imersão prática em cibersegurança.' }, en: { t: 'Request immersion at SENAI', d: 'Hands-on cybersecurity immersion.' } }
  ],
  socials: [
    { id: 'instagram', label: '@request.coffee', url: 'https://www.instagram.com/request.coffee' },
    { id: 'linkedin',  label: 'Request.Coffee',  url: 'https://www.linkedin.com/company/request-coffee' },
    { id: 'github',    label: 'request-coffee',  url: 'https://github.com/request-coffee' },
    { id: 'whatsapp',  label: 'WhatsApp',        url: 'https://wa.me/5511993119429' }
  ]
};

/* Request Solutions: client software. No site yet, and client work stays
   confidential, so it shows up only as anonymous "Request Solutions" projects. */
const SOLUTIONS = {
  name: 'Request Solutions',
  points: [
    { pt: 'Sistemas sob medida que viram o dia a dia da empresa: operação, RH, campo e dados.', en: 'Custom systems that become the company\'s day to day: operations, HR, field work and data.' },
    { pt: 'Segurança no desenho desde o começo, não remendada no final.', en: 'Security in the design from the start, not patched in at the end.' },
    { pt: 'Cliente e dado ficam em sigilo. Aqui só aparece o problema, a stack e o que saiu.', en: 'Clients and data stay confidential. Only the problem, the stack and the result show up here.' }
  ]
};

/* ───────────────────────── Experience (LinkedIn) ───────────────────────── */
/* `end: null` means current. Durations are computed in app.js. */

const EXPERIENCE = [
  {
    id: 'request', start: '2025-08', end: null, hue: 268,
    company: 'Request.Coffee · Request Solutions', url: 'https://request.coffee',
    pt: {
      role: 'CEO & Co-fundador', place: 'São Paulo · Híbrido',
      summary: 'Abri a Request com o Marcelo em 2025. Hoje são duas empresas: a Request.Coffee cuida de CTF, treinamento e eventos, e a Request Solutions faz o software dos clientes.',
      points: [
        'Coffee: construímos o Request Labs, nossa plataforma de CTF (patente depositada).',
        'Coffee: montei os treinamentos de Ethical Hacking, Pentest e Defensive Coding e levo a Request pra eventos, como as imersões no SENAI.',
        'Solutions: desenho e escrevo os sistemas dos clientes, do banco ao app.',
        'Fecho parcerias e cuido da parte técnica das duas.'
      ]
    },
    en: {
      role: 'CEO & Co-founder', place: 'São Paulo · Hybrid',
      summary: 'Started Request with Marcelo in 2025. Today it is two companies: Request.Coffee runs CTFs, training and events, and Request Solutions builds software for clients.',
      points: [
        'Coffee: we built Request Labs, our CTF platform (patent filed).',
        'Coffee: built the Ethical Hacking, Pentesting and Defensive Coding courses and take Request to events, like the SENAI immersions.',
        'Solutions: design and write the client systems, from the database to the app.',
        'Close partnerships and own the technical side of both.'
      ]
    },
    tags: ['Leadership', 'Ethical Hacking', 'CTF', 'Training', 'Secure Software']
  },
  {
    id: 'lit', start: '2024-05', end: '2024-12', hue: 288,
    company: 'LIT — Inteligência e Tecnologia',
    pt: {
      role: 'Investigative Analyst', place: 'São Paulo · Presencial',
      summary: 'Investigação e inteligência digital: achar a ameaça no meio de muito dado.',
      points: [
        'Investigações de inteligência digital e identificação de ameaças.',
        'Análise de bases grandes pra montar relatório investigativo.',
        'Relatórios de inteligência pra apoiar decisão de risco.',
        'Automatizei parte do fluxo de investigação, o que encurtou o tempo até achar as ameaças críticas.'
      ]
    },
    en: {
      role: 'Investigative Analyst', place: 'São Paulo · On-site',
      summary: 'Investigations and digital intelligence: finding the threat inside a lot of data.',
      points: [
        'Digital intelligence investigations and threat identification.',
        'Analysed large data sets to build investigative reports.',
        'Wrote intelligence reports to support risk decisions.',
        'Automated part of the investigation workflow, which cut the time to find critical threats.'
      ]
    },
    tags: ['OSINT', 'Threat Intelligence', 'Data Analysis', 'Reporting']
  },
  {
    id: 'ventura-dev', start: '2022-07', end: '2024-02', hue: 306,
    company: 'Ventura ERM',
    pt: {
      role: 'Software Engineer', place: 'São Paulo · Híbrido',
      summary: 'Ferramentas internas de detecção e alerta, escritas por quem fazia a perícia.',
      points: [
        'Scripts em Python/RegEx para automatizar detecção de comportamento malicioso, análise de tráfego de firewall e monitoramento de IPs.',
        'Sistema de alertas integrado à AWS usando logs do CloudTrail para reportar ameaças de infraestrutura em tempo real.',
        'Sistema próprio de gestão de tarefas para fluxos de projeto, alocação de recursos e rastreio de evidências.',
        'Do desenvolvimento ao QA e à documentação, em time pequeno.'
      ]
    },
    en: {
      role: 'Software Engineer', place: 'São Paulo · Hybrid',
      summary: 'Internal detection and alerting tools, written by someone who also did the forensics.',
      points: [
        'Python/RegEx tooling to automate detection of malicious behaviour, firewall traffic analysis and IP monitoring.',
        'AWS-integrated alerting built on CloudTrail logs to report infrastructure threats in real time.',
        'In-house task management system for project workflows, resource allocation and evidence tracking.',
        'Development through QA and documentation, in a small team.'
      ]
    },
    tags: ['Python', 'RegEx', 'AWS CloudTrail', 'CloudFormation', 'Automation']
  },
  {
    id: 'ventura-forensics', start: '2021-07', end: '2024-02', hue: 330,
    company: 'Ventura ERM',
    pt: {
      role: 'Digital Forensics Analyst', place: 'São Paulo · Híbrido',
      summary: 'Resposta a incidente e perícia: ransomware, vazamento e evidência pra processo judicial.',
      points: [
        'Liderei a recuperação de ataques de ransomware graves, trazendo sistemas criptografados de volta.',
        'Achei e recuperei dados exfiltrados em vários casos, que viraram prova em processo judicial.',
        'Investigações de intrusão em Windows e Linux, com análise de logs de tráfego.',
        'Coleta, preservação e análise forense de servidores e redes com IPED e Magnet AXIOM.',
        'Análise de malware, OSINT e recuperação de dados com cadeia de custódia preservada.'
      ]
    },
    en: {
      role: 'Digital Forensics Analyst', place: 'São Paulo · Hybrid',
      summary: 'Incident response and forensics: ransomware, breaches and evidence for court.',
      points: [
        'Led recovery from serious ransomware attacks, bringing encrypted systems back.',
        'Found and recovered exfiltrated data in several cases, which became evidence in court.',
        'Intrusion investigations across Windows and Linux, including traffic log analysis.',
        'Collection, preservation and forensic analysis of servers and networks with IPED and Magnet AXIOM.',
        'Malware analysis, OSINT and data recovery with preserved chain of custody.'
      ]
    },
    tags: ['DFIR', 'IPED', 'Magnet AXIOM', 'Malware Analysis', 'Linux']
  }
];

/* ───────────────────────── Education & languages ───────────────────────── */

const EDUCATION = [
  {
    school: 'Universidade Cruzeiro do Sul', start: '2025', end: '2029', current: true, hue: 268,
    pt: { degree: 'Bacharelado em Ciência da Computação', note: 'Hackathon da Cruzeiro do Sul: plataforma de farmácia (CRUZ)' },
    en: { degree: "Bachelor's in Computer Science", note: 'Cruzeiro do Sul hackathon: pharmacy platform (CRUZ)' }
  },
  {
    school: 'Cultura Inglesa', start: '2012', end: '2020', hue: 292,
    pt: { degree: 'Inglês', note: 'Oito anos de curso' },
    en: { degree: 'English', note: 'Eight years of classes' }
  },
  {
    school: 'West Georgia Technical College (US) · VanWest College (CA)', start: '2017', end: '2018', hue: 250,
    pt: { degree: 'Intercâmbios de inglês', note: 'EUA: 6 semanas, jul–ago 2018 · Canadá: 4 semanas, jul 2017' },
    en: { degree: 'English exchange programmes', note: 'USA: 6 weeks, Jul–Aug 2018 · Canada: 4 weeks, Jul 2017' }
  }
];

const LANGUAGES = [
  { pt: { n: 'Português', l: 'Nativo' },  en: { n: 'Portuguese', l: 'Native' },   level: 100 },
  { pt: { n: 'Inglês',    l: 'Avançado' }, en: { n: 'English',    l: 'Advanced' }, level: 85 }
];

/* ───────────────────────── Skills ───────────────────────── */

const SPECIALTIES = [
  { icon: 'crosshair', pt: { t: 'Pentest e ethical hacking',     d: 'Achar a porta de entrada antes de quem não foi convidado.' },
                     en: { t: 'Pentest e ethical hacking',     d: 'Finding the way in before someone uninvited does.' } },
  { icon: 'search',   pt: { t: 'Forense e resposta a incidente', d: 'Ransomware, intrusão e vazamento. Coletar, preservar e explicar o que aconteceu.' },
                     en: { t: 'Forensics and incident response', d: 'Ransomware, intrusions and breaches. Collect, preserve and explain what happened.' } },
  { icon: 'globe',    pt: { t: 'OSINT e threat intel',          d: 'Cruzar fonte aberta até a história fazer sentido.' },
                     en: { t: 'OSINT and threat intel',        d: 'Cross-checking open sources until the story makes sense.' } },
  { icon: 'code',     pt: { t: 'Desenvolvimento Seguro',         d: 'Pensar em segurança desde o desenho do sistema, não no final.' },
                     en: { t: 'Secure Software Development',    d: 'Thinking about security when the system is designed, not at the end.' } },
  { icon: 'bug',      pt: { t: 'Malware e nuvem',               d: 'Análise de malware e detecção em cima de log da AWS.' },
                     en: { t: 'Malware and cloud',             d: 'Malware analysis and detection on top of AWS logs.' } },
  { icon: 'flag',     pt: { t: 'Treinamento e CTF',             d: 'Ensinar dev e time de segurança a pensar como atacante.' },
                     en: { t: 'Training and CTF',              d: 'Teaching devs and security teams to think like attackers.' } }
];

/* Icon ids map to files in assets/icons/<id>.svg (skillicons.dev, MIT). */
const STACK = [
  { key: 'languages', icons: [['py','Python'],['ts','TypeScript'],['js','JavaScript'],['c','C'],['cpp','C++'],['cs','C#'],['java','Java'],['go','Go'],['bash','Bash'],['powershell','PowerShell'],['html','HTML'],['css','CSS']] },
  { key: 'web',       icons: [['react','React'],['nextjs','Next.js'],['vite','Vite'],['tailwind','Tailwind'],['threejs','Three.js'],['nodejs','Node.js'],['express','Express'],['django','Django'],['fastapi','FastAPI'],['flask','Flask']] },
  { key: 'infra',     icons: [['postgres','PostgreSQL'],['sqlite','SQLite'],['mongodb','MongoDB'],['docker','Docker'],['aws','AWS'],['linux','Linux'],['kali','Kali Linux'],['githubactions','GitHub Actions'],['vercel','Vercel'],['pytorch','PyTorch'],['git','Git']] }
];

const TOOLS = ['IPED', 'Magnet AXIOM', 'Kali Linux', 'AWS CloudTrail', 'AWS CloudFormation', 'RegEx', 'OSINT', 'SDR / RF', 'Stable Diffusion', 'ControlNet', 'LLM agents', 'MCP servers', 'Unreal Engine 5', 'Reinforcement learning', 'ETL pipelines'];

const SOFT = {
  pt: ['Liderança', 'Treinamento e desenvolvimento', 'Gestão de projetos', 'Trabalho sob pressão', 'Atenção aos detalhes', 'Relacionamento interpessoal', 'Espírito de equipe', 'Criatividade', 'Disciplina', 'Foco', 'Gestão emocional', 'Engenharia social'],
  en: ['Leadership', 'Training & development', 'Project management', 'Working under pressure', 'Attention to detail', 'Interpersonal skills', 'Team spirit', 'Creativity', 'Discipline', 'Focus', 'Emotional management', 'Social engineering']
};

const ASSESSMENTS = ['Python', 'Linux'];   /* LinkedIn skill assessments passed */

/* ───────────────────────── Projects ───────────────────────── */
/*
  cat     : security | enterprise | ai | games | web
  art     : radar | wave | graph | grid | flow | stack | shield | terminal
  hue     : 0–360, tints the cover art (kept in the purple/magenta family)
  private : true → "Confidential" badge, no link
  repo    : public repo name under github.com/Renan-Pontes
  live    : public deployment
  image   : real screenshot (replaces the generated cover art)
*/
const PROJECTS = [
  /* ───────── Security & OSINT ───────── */
  {
    id: 'osint-platform', cat: 'security', art: 'radar', hue: 268,
    image: 'assets/img/osint-platform.jpg', private: true, featured: true,
    tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'OSINT'],
    en: { title: 'OSINT Intelligence Platform', kicker: 'Private · Personal product',
      desc: 'Pulls OSINT from many public sources into one place and one format, and shows the links an analyst would miss with twenty tabs open.',
      points: ['Multi-source collectors with rate-limit handling', 'Normalised entity model for cross-source correlation', 'Analyst dashboard with saved investigations'] },
    pt: { title: 'Plataforma de Inteligência OSINT', kicker: 'Privado · Produto pessoal',
      desc: 'Junta OSINT de várias fontes públicas num lugar só, no mesmo formato, e mostra as ligações que o analista perderia com vinte abas abertas.',
      points: ['Coletores multi-fonte com tratamento de rate limit', 'Modelo de entidades normalizado para correlação', 'Dashboard de analista com investigações salvas'] }
  },
  {
    id: 'request-cup', cat: 'security', art: 'graph', hue: 300,
    image: 'assets/img/request-cup.jpg', featured: true,
    tags: ['React', 'WebSocket', 'Real-time', 'Request.Coffee'],
    en: { title: 'Request Cup: live CTF arena', kicker: 'Request.Coffee · Labs',
      desc: 'A live competition platform built for Request.Coffee events: the organiser projects a room code on the big screen, players join from their phones, and the whole arena stays in sync in real time.',
      points: ['Room codes and instant join from any phone', 'Real-time state synced across every player', "Built for Cyber World Cup '26 events"] },
    pt: { title: 'Request Cup: arena de CTF ao vivo', kicker: 'Request.Coffee · Labs',
      desc: 'Plataforma de competição ao vivo feita para os eventos da Request.Coffee: o organizador projeta o código da sala no telão, os jogadores entram pelo celular e a arena inteira fica sincronizada em tempo real.',
      points: ['Código de sala e entrada instantânea pelo celular', 'Estado sincronizado em tempo real entre todos', "Feito para os eventos do Cyber World Cup '26"] }
  },
  {
    id: 'investigation-graph', cat: 'security', art: 'graph', hue: 268, private: true, featured: true,
    tags: ['Python', 'D3.js', 'Graph analysis'],
    en: { title: 'Investigation Graph Engine', kicker: 'Private · Personal tool',
      desc: 'Takes a pile of investigation records and turns it into a graph: entities are nodes, relationships are edges. You see the shape of the case instead of digging through spreadsheets.',
      points: ['Entity/relationship extraction from raw records', 'Force-directed interactive exploration', 'Path finding between entities of interest'] },
    pt: { title: 'Motor de Grafos para Investigação', kicker: 'Privado · Ferramenta pessoal',
      desc: 'Pega uma pilha de registros de investigação e vira um grafo: entidade é nó, relação é aresta. Dá pra ver o formato do caso em vez de caçar em planilha.',
      points: ['Extração de entidades e relações de registros brutos', 'Exploração interativa force-directed', 'Busca de caminhos entre entidades de interesse'] }
  },
  {
    id: 'sdr-toolkit', cat: 'security', art: 'wave', hue: 250,
    image: 'assets/img/sdr-toolkit.jpg', private: true, featured: true,
    tags: ['TypeScript', 'SDR', 'Signal processing'],
    en: { title: 'SDR Signal Analysis Toolkit', kicker: 'Private · Personal research',
      desc: 'A control and analysis interface for software-defined radio hardware: sweeps the spectrum, records captures and renders them as a live waterfall so unknown signals can be characterised.',
      points: ['Scripted spectrum sweeps with saved presets', 'Live waterfall and spectrogram rendering', 'Capture library with replay and annotation'] },
    pt: { title: 'Toolkit de Análise de Sinais SDR', kicker: 'Privado · Pesquisa pessoal',
      desc: 'Interface de controle e análise para hardware de rádio definido por software: varre o espectro, grava capturas e renderiza em waterfall ao vivo para caracterizar sinais desconhecidos.',
      points: ['Varreduras de espectro roteirizadas com presets', 'Waterfall e espectrograma em tempo real', 'Biblioteca de capturas com replay e anotação'] }
  },
  {
    id: 'fraud-detection', cat: 'security', art: 'shield', hue: 330,
    image: 'assets/img/fraud-portal.jpg', private: true, featured: true,
    tags: ['Python', 'Anomaly detection', 'Pandas'],
    en: { title: 'Internal Fraud Detection System', kicker: 'Private · Request Solutions',
      desc: 'Catches fraud by people inside the company: it learns each user\'s normal behaviour and flags sensitive operations that drift too far from it.',
      points: ['Per-user behavioural baselines', 'Risk scoring on sensitive transactions', 'Alert pipeline with analyst triage queue'] },
    pt: { title: 'Sistema de Detecção de Fraude Interna', kicker: 'Privado · Request Solutions',
      desc: 'Pega fraude feita por quem tá dentro da empresa: aprende o comportamento normal de cada usuário e avisa quando uma operação sensível foge muito disso.',
      points: ['Baseline de comportamento por usuário', 'Score de risco em transações sensíveis', 'Pipeline de alertas com fila de triagem'] }
  },
  {
    id: 'osint-collectors', cat: 'security', art: 'flow', hue: 284, private: true,
    tags: ['JavaScript', 'Linux VPS', 'Automation'],
    en: { title: 'Distributed Collection Nodes', kicker: 'Private · Personal infrastructure',
      desc: 'The collection layer behind the OSINT platform: scheduled workers running on remote Linux nodes, each responsible for one source, reporting health back to a central queue.',
      points: ['Scheduled workers isolated per source', 'Health reporting and automatic restart', 'Central queue with retry and backoff'] },
    pt: { title: 'Nós de Coleta Distribuída', kicker: 'Privado · Infra pessoal',
      desc: 'A camada de coleta por trás da plataforma OSINT: workers agendados em nós Linux remotos, cada um responsável por uma fonte, reportando saúde para uma fila central.',
      points: ['Workers agendados e isolados por fonte', 'Report de saúde e restart automático', 'Fila central com retry e backoff'] }
  },
  {
    id: 'endpoint-dlp', cat: 'security', art: 'shield', hue: 276, private: true, featured: true,
    tags: ['Go', 'DLP', 'Windows hardening', 'Ed25519'],
    en: { title: 'Endpoint DLP Agent', kicker: 'Private · Request Solutions',
      desc: 'An agent installed on every machine of a client company, run from one central console. It blocks AI tools and unwanted sites, watches the clipboard for sensitive data and hardens Windows, with rules per department.',
      points: ['Policies are signed, and the agent checks the signature before applying them', 'Clipboard DLP, web and AI blocking, USB and software allow-lists', 'Remote support only with the user\'s consent, password vault and signed auto-update'] },
    pt: { title: 'Agente de DLP para Estações', kicker: 'Privado · Request Solutions',
      desc: 'Agente instalado em cada máquina de uma empresa cliente, comandado por um console central. Bloqueia IA e site indevido, vigia a área de transferência atrás de dado sensível e endurece o Windows, com regra por setor.',
      points: ['Política assinada: o agente confere a assinatura antes de aplicar', 'DLP de área de transferência, bloqueio web e de IA, USB e software permitido', 'Suporte remoto só com consentimento, cofre de senhas e auto-update assinado'] }
  },
  {
    id: 'due-diligence', cat: 'security', art: 'radar', hue: 300, private: true,
    tags: ['Python', 'Django', 'React', 'TypeScript'],
    en: { title: 'Due Diligence Lookup Platform', kicker: 'Private · Request Solutions',
      desc: 'An investigation workspace for an anti-fraud company: people, company, property and vehicle lookups across paid data sources, with the cost of each lookup known up front and the result exported as a report.',
      points: ['Credit system per account, with the price of every source documented', 'Investigation panels grouped by subject', 'Structured reports exported to Word, Excel and PDF'] },
    pt: { title: 'Plataforma de Consultas e Due Diligence', kicker: 'Privado · Request Solutions',
      desc: 'Área de investigação para uma empresa de antifraude: consulta de pessoa, empresa, imóvel e veículo em várias fontes pagas, com o custo de cada busca conhecido antes e o resultado saindo em relatório.',
      points: ['Créditos por conta, com o preço de cada fonte documentado', 'Painéis de investigação agrupados por assunto', 'Relatórios estruturados em Word, Excel e PDF'] }
  },
  {
    id: 'ai-ctf', cat: 'security', art: 'terminal', hue: 318,
    tags: ['Python', 'Flask', 'Docker', 'LLM'],
    en: { title: 'Top Secrets AI: prompt injection CTF', kicker: 'Request.Coffee · Event',
      desc: 'A ten-minute CTF for a corporate event: a language model keeps the flag in its system prompt, and players have to talk it into giving it away.',
      points: ['Prompt injection and social engineering against an AI', 'Runs in the same Flask + Docker format as our other CTFs', 'API key kept out of the repo and out of the container image'] },
    pt: { title: 'Top Secrets AI: CTF de prompt injection', kicker: 'Request.Coffee · Evento',
      desc: 'CTF de dez minutos feito pra evento corporativo: um modelo de linguagem guarda a flag no prompt de sistema e o jogador tem que convencer ele a entregar.',
      points: ['Prompt injection e engenharia social contra IA', 'Mesmo formato Flask + Docker dos nossos outros CTFs', 'Chave de API fora do repositório e fora da imagem'] }
  },
  {
    id: 'account-security', cat: 'security', art: 'shield', hue: 262, private: true,
    tags: ['Python', 'Auditing', 'Hardening'],
    en: { title: 'Digital Account Security Auditor', kicker: 'Private · Personal tool',
      desc: 'Looks at a digital account and tells you what is exposed, what is misconfigured and what to fix first.',
      points: ['Exposure and breach checks', 'Configuration weakness detection', 'Prioritised, actionable remediation report'] },
    pt: { title: 'Auditor de Segurança de Contas Digitais', kicker: 'Privado · Ferramenta pessoal',
      desc: 'Olha uma conta digital e diz o que tá exposto, o que tá mal configurado e o que corrigir primeiro.',
      points: ['Checagem de exposição e vazamentos', 'Detecção de configuração fraca', 'Relatório de correção priorizado e acionável'] }
  },

  /* ───────── Enterprise ───────── */
  {
    id: 'security-ops-hub', cat: 'enterprise', art: 'grid', hue: 276,
    image: 'assets/img/ops-hub.jpg', private: true, featured: true,
    tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    en: { title: 'Unified Security Operations Hub', kicker: 'Private · Request Solutions',
      desc: 'A private security company ran its operation on six tools that did not talk to each other. I merged them into one system with one login and one database.',
      points: ['Consolidated six internal tools into one platform', 'Role-based access across departments', 'Supervision reports with photos, written up by AI in the company template', 'Forms app with public links, a TV wall for the control room and a bug/idea button on every page'] },
    pt: { title: 'Núcleo Unificado de Operações de Segurança', kicker: 'Privado · Request Solutions',
      desc: 'Uma empresa de segurança privada tocava a operação em seis ferramentas que não conversavam. Juntei tudo num sistema só, com um login e um banco.',
      points: ['Consolidou seis ferramentas internas em uma plataforma', 'Controle de acesso por papel entre departamentos', 'Relatório de supervisão com fotos, redigido pela IA no modelo da empresa', 'App de formulários com link público, telão da central e botão de bug/ideia em toda página'] }
  },
  {
    id: 'family-safety', cat: 'enterprise', art: 'radar', hue: 262, private: true, featured: true,
    tags: ['Django', 'React', 'React Native', 'Expo'],
    en: { title: 'Personal Safety &amp; Family Monitoring', kicker: 'Private · Request Solutions',
      desc: 'A premium personal safety platform: family members share location with consent, trigger panic, alert or assistance from the app, and a control room answers, chats and dispatches field agents.',
      points: ['Mobile app, operator console and control-room TV walls', 'Panic with live stream and evidence, alerts that escalate on a timer', 'Built on explicit consent: nothing is tracked in secret'] },
    pt: { title: 'Segurança Pessoal e Monitoramento Familiar', kicker: 'Privado · Request Solutions',
      desc: 'Plataforma de segurança pessoal para público premium: a família compartilha localização com consentimento, aciona pânico, alerta ou assistência pelo app, e a central responde, conversa e despacha agente de campo.',
      points: ['App, console do operador e telões da central', 'Pânico com transmissão ao vivo e evidência, alerta que escala sozinho', 'Tudo com consentimento explícito: nada é rastreado escondido'] }
  },
  {
    id: 'auction-pricing', cat: 'enterprise', art: 'graph', hue: 290, private: true,
    tags: ['Django', 'React', 'Python', 'LLM'],
    en: { title: 'Auction Pricing Assistant', kicker: 'Private · Request Solutions',
      desc: 'Prices properties and vehicles for auctioneers: market comparables plus an AI estimate, and the system learns from the experts who use it.',
      points: ['Desktop app with licence tied to the machine', 'Central API for accounts, licences and releases', 'Admin site with download, licence reset and panel'] },
    pt: { title: 'Precificação para Leiloeiros', kicker: 'Privado · Request Solutions',
      desc: 'Avalia imóvel e veículo para leiloeiro: comparáveis de mercado mais uma estimativa da IA, e o sistema aprende com os especialistas que usam.',
      points: ['App desktop com licença presa à máquina', 'API central de contas, licenças e versões', 'Site com download, reset de licença e painel admin'] }
  },
  {
    id: 'company-mail', cat: 'enterprise', art: 'flow', hue: 304, private: true,
    tags: ['Python', 'TypeScript', 'React', 'Docker'],
    en: { title: 'Company Webmail &amp; Prospecting', kicker: 'Private · Request Solutions',
      desc: 'Webmail for a company\'s own domain, in its brand, used by sales and operations to send and receive email, book meetings, log leads in the CRM and search the national company registry for prospects.',
      points: ['Inbox, sending and scheduling in one place', 'Leads go straight into the CRM', 'Company search on the public business registry'] },
    pt: { title: 'Webmail e Prospecção da Empresa', kicker: 'Privado · Request Solutions',
      desc: 'Webmail próprio no domínio da empresa, com a identidade dela, que o comercial e a operação usam pra mandar e receber e-mail, marcar reunião, registrar lead no CRM e buscar empresa na base de CNPJ pra prospectar.',
      points: ['Caixa, envio e agenda no mesmo lugar', 'Lead vai direto pro CRM', 'Busca de empresas na base pública de CNPJ'] }
  },
  {
    id: 'franchise-market', cat: 'enterprise', art: 'grid', hue: 270, private: true,
    tags: ['React', 'TypeScript', 'Tailwind', 'Django'],
    en: { title: 'Franchise Resale Marketplace', kicker: 'Private · Request Solutions',
      desc: 'A marketplace for handing over franchises and commercial spots, built with my partner from the client\'s HTML prototype.',
      points: ['React 19 + Vite front end on a Django REST API', 'Listings, search and seller contact'] },
    pt: { title: 'Marketplace de Repasse de Franquias', kicker: 'Privado · Request Solutions',
      desc: 'Marketplace pra repassar franquia e ponto comercial, feito com meu sócio a partir do protótipo em HTML que o cliente mandou.',
      points: ['Front em React 19 + Vite numa API Django REST', 'Anúncios, busca e contato com o vendedor'] }
  },
  {
    id: 'care-home', cat: 'enterprise', art: 'stack', hue: 330, private: true,
    tags: ['Django', 'DRF', 'Next.js', 'TypeScript'],
    en: { title: 'Elo: care home management', kicker: 'Private · University outreach',
      desc: 'A system for long-term care homes, started as a university outreach project: residents, medication, stock, care and a portal where family sees what the home chose to share.',
      points: ['Medication and stock by batch, with every correction audited', 'Family portal limited to their own relative', 'Sign-up with voucher or admin approval'] },
    pt: { title: 'Elo: gestão do cuidado', kicker: 'Privado · Extensão universitária',
      desc: 'Sistema para instituição de longa permanência, nascido de um projeto de extensão da faculdade: residentes, medicamentos, estoque, cuidados e um portal onde a família vê o que a casa escolheu compartilhar.',
      points: ['Medicamento e estoque por lote, com toda correção auditada', 'Portal da família restrito ao próprio residente', 'Cadastro liberado por cupom ou pelo administrador'] }
  },
  {
    id: 'hiring-system', cat: 'enterprise', art: 'flow', hue: 296,
    image: 'assets/img/hiring-portal.jpg', private: true,
    tags: ['JavaScript', 'Node.js', 'Workflow'],
    en: { title: 'Hiring &amp; Onboarding System', kicker: 'Private · Request Solutions',
      desc: 'Paperless hiring: the candidate signs up, sends documents, the system validates them and approval goes through tracked steps. It used to be printed forms and messages.',
      points: ['Candidate intake with document validation', 'Multi-step approval flow with audit trail', 'Cut manual paperwork out of every hire'] },
    pt: { title: 'Sistema de Contratação e Onboarding', kicker: 'Privado · Request Solutions',
      desc: 'Contratação sem papel: o candidato entra, manda os documentos, o sistema valida e a aprovação passa por etapas com registro. Antes era formulário impresso e mensagem.',
      points: ['Entrada de candidatos com validação de documentos', 'Fluxo de aprovação em etapas com trilha de auditoria', 'Eliminou papelada manual em cada contratação'] }
  },
  {
    id: 'field-dashboard', cat: 'enterprise', art: 'grid', hue: 256,
    image: 'assets/img/field-dashboard.jpg', private: true,
    tags: ['JavaScript', 'Dashboards', 'Real-time'],
    en: { title: 'Field Operations Dashboard', kicker: 'Private · Request Solutions',
      desc: 'A panel for field teams: live status, history and the numbers management actually looks at, on a screen made for the wall.',
      points: ['Live operational status at a glance', 'Historical activity and trend views', 'Designed for always-on wall displays'] },
    pt: { title: 'Dashboard de Operações em Campo', kicker: 'Privado · Request Solutions',
      desc: 'Painel pra equipe em campo: status ao vivo, histórico e os números que a gestão olha de verdade, numa tela feita pra ficar na parede.',
      points: ['Status operacional ao vivo em uma olhada', 'Visões de histórico e tendência', 'Pensado para telas de parede sempre ligadas'] }
  },
  {
    id: 'uptime-monitor', cat: 'enterprise', art: 'wave', hue: 312, private: true,
    tags: ['HTML', 'JavaScript', 'Monitoring'],
    en: { title: 'Camera Uptime Monitor', kicker: 'Private · Request Solutions',
      desc: 'Very simple: keeps pinging the surveillance cameras and makes it obvious when one drops. Before this, an offline camera could go days unnoticed.',
      points: ['Continuous reachability checks across the fleet', 'Immediate visual flag on any offline device', 'Zero-dependency, runs anywhere'] },
    pt: { title: 'Monitor de Disponibilidade de Câmeras', kicker: 'Privado · Request Solutions',
      desc: 'Bem simples: fica pingando as câmeras de vigilância e deixa gritante quando uma cai. Antes, câmera offline passava dias sem ninguém ver.',
      points: ['Checagem contínua de alcance em toda a frota', 'Sinalização visual imediata de dispositivo offline', 'Sem dependências, roda em qualquer lugar'] }
  },
  {
    id: 'records-pipeline', cat: 'enterprise', art: 'flow', hue: 244, private: true,
    tags: ['Python', 'ETL', 'Pandas'],
    en: { title: 'Public Records Data Pipeline', kicker: 'Private · Request Solutions',
      desc: 'Every month it downloads public government datasets, cleans them, compares with the previous month and writes a report. It used to be downloads and spreadsheets by hand.',
      points: ['Scheduled monthly ingestion and cleaning', 'Reconciliation against previous cycles', 'Automated reporting output'] },
    pt: { title: 'Pipeline de Dados de Registros Públicos', kicker: 'Privado · Request Solutions',
      desc: 'Todo mês baixa bases públicas do governo, limpa, compara com o mês anterior e gera relatório. Antes era download e planilha na mão.',
      points: ['Ingestão e limpeza mensais agendadas', 'Reconciliação com ciclos anteriores', 'Geração automatizada de relatórios'] }
  },

  /* ───────── AI & Automation ───────── */
  {
    id: 'ai-video', cat: 'ai', art: 'stack', hue: 288, private: true, featured: true,
    tags: ['Python', 'PyTorch', 'CogVideoX-5b-I2V', 'XTTS-v2'],
    en: { title: 'Modular AI Video Generator', kicker: 'Private · Personal R&amp;D',
      desc: 'Goes from a text prompt to a finished clip: image, image-to-video and voice, with a swappable model at each step.',
      points: ['Text + image + audio in one modular pipeline', 'CogVideoX-5b-I2V for image-to-video synthesis', 'XTTS-v2 voice cloning for narration'] },
    pt: { title: 'Gerador de Vídeo com IA Modular', kicker: 'Privado · P&amp;D pessoal',
      desc: 'Vai do prompt de texto ao vídeo pronto: imagem, image-to-video e voz, e dá pra trocar o modelo de cada etapa.',
      points: ['Texto + imagem + áudio em um pipeline modular', 'CogVideoX-5b-I2V para síntese image-to-video', 'Clonagem de voz com XTTS-v2 para narração'] }
  },
  {
    id: 'spritesheet', cat: 'ai', art: 'stack', hue: 318,
    image: 'assets/img/spritesheet.jpg', repo: 'SpriteSheetCreator_WithAI',
    tags: ['Python', 'PyTorch', 'Stable Diffusion', 'ControlNet'],
    en: { title: 'SpriteSheet Creator with AI', kicker: 'Open source · 100% local AI',
      desc: 'Upload a character image, pick an animation (walk, run, attack, jump) and get a consistent sprite sheet. It all runs on your machine with open models.',
      points: ['IP-Adapter + fixed seed + ControlNet OpenPose for frame-to-frame consistency', 'Stable Diffusion 1.5 + LCM-LoRA for fast generation', 'Exports a JSON skeleton rig and body-part PNGs for any engine'] },
    pt: { title: 'SpriteSheet Creator com IA', kicker: 'Open source · IA 100% local',
      desc: 'Você manda a imagem de um personagem, escolhe a animação (andar, correr, atacar, pular) e sai um spritesheet coerente. Roda tudo na sua máquina, com modelo aberto.',
      points: ['IP-Adapter + seed fixa + ControlNet OpenPose para consistência entre frames', 'Stable Diffusion 1.5 + LCM-LoRA para geração rápida', 'Exporta rig com esqueleto em JSON e partes do corpo em PNG'] }
  },
  {
    id: 'agent-plugin', cat: 'ai', art: 'terminal', hue: 272, private: true,
    tags: ['LLM agents', 'Tooling', 'Automation'],
    en: { title: 'Coding Agent Plugin', kicker: 'Private · Personal tool',
      desc: 'A plugin for my coding agent with commands for my stack. What took ten steps becomes one.',
      points: ['Commands wired to my own workflow', 'Repeated tasks become one command'] },
    pt: { title: 'Plugin para Agente de Código', kicker: 'Privado · Ferramenta pessoal',
      desc: 'Plugin pro meu agente de código com comandos da minha stack. O que eu fazia em dez passos vira um.',
      points: ['Comandos ligados ao meu fluxo de trabalho', 'Tarefa repetida vira um comando'] }
  },
  {
    id: 'bloxmcp', cat: 'ai', art: 'terminal', hue: 268, private: true, featured: true,
    tags: ['Node.js', 'MCP', 'Luau', 'Roblox Studio'],
    en: { title: 'BloxMCP + BloxAnimator', kicker: 'Private · Personal tool',
      desc: 'My own MCP server for Roblox Studio, free, so an AI agent can build, script and playtest inside the editor. It ships with an animator in the style of Moon Animator that turns a timeline into an ability script.',
      points: ['Node server talking to a Studio plugin over a local bridge', 'Panel in Studio showing the agent\'s task list live', 'Timeline animator with pose mode, VFX presets and export to a keybound ability'] },
    pt: { title: 'BloxMCP + BloxAnimator', kicker: 'Privado · Ferramenta pessoal',
      desc: 'Meu próprio servidor MCP pro Roblox Studio, de graça, pra um agente de IA construir, programar e testar dentro do editor. Vem com um animador no estilo do Moon Animator que transforma a timeline em script de habilidade.',
      points: ['Servidor Node conversando com um plugin do Studio por uma ponte local', 'Painel no Studio com a lista de tarefas do agente ao vivo', 'Animador com modo pose, presets de VFX e exportação pra habilidade com tecla'] }
  },
  {
    id: 'mangamcp', cat: 'ai', art: 'stack', hue: 300, private: true,
    tags: ['C#', 'BepInEx', 'IL2CPP', 'MCP'],
    en: { title: 'MangaMCP', kicker: 'Private · Personal tool',
      desc: 'An MCP server for a 3D manga app on Steam. I read the app\'s compiled code, wrote a plugin that runs inside it and control scenes, poses and camera from there, without touching the screen. It also lays out the page: panels, balloons and sound effects.',
      points: ['BepInEx plugin with Harmony hooks inside a Unity IL2CPP build', 'Scene files edited directly; poses, camera and render through the bridge', 'Page composer with panels, balloons and speed lines'] },
    pt: { title: 'MangaMCP', kicker: 'Privado · Ferramenta pessoal',
      desc: 'Servidor MCP pra um app de mangá 3D da Steam. Li o código compilado do app, escrevi um plugin que roda dentro dele e controlo cena, pose e câmera por ali, sem mexer na tela. Também monta a página: quadros, balões e onomatopeias.',
      points: ['Plugin BepInEx com hooks Harmony dentro de um build Unity IL2CPP', 'Arquivo de cena editado direto; pose, câmera e render pela ponte', 'Montador de página com quadros, balões e linhas de velocidade'] }
  },
  {
    id: 'papermcp', cat: 'ai', art: 'grid', hue: 250, private: true,
    tags: ['Node.js', 'MCP', 'SVG', 'Game dev'],
    en: { title: 'PaperMCP', kicker: 'Private · Personal tool',
      desc: 'An MCP server for RPG Paper Maker: it edits the project files to create maps, paint tiles, place NPCs with events and import art, and starts a playtest to check the result.',
      points: ['Map, paint, object and database tools on the project JSON', 'Event scripting from a small DSL', 'Automatic backup before every change'] },
    pt: { title: 'PaperMCP', kicker: 'Privado · Ferramenta pessoal',
      desc: 'Servidor MCP pro RPG Paper Maker: edita os arquivos do projeto pra criar mapa, pintar tile, pôr NPC com evento e importar arte, e abre o playtest pra conferir.',
      points: ['Ferramentas de mapa, pintura, objetos e banco em cima do JSON do projeto', 'Eventos escritos numa DSL pequena', 'Backup automático antes de cada mudança'] }
  },
  {
    id: 'portable-claude', cat: 'ai', art: 'terminal', hue: 284, private: true,
    tags: ['C#', '.NET 9', 'Windows'],
    en: { title: 'Portable Claude', kicker: 'Private · Personal tool',
      desc: 'A tray app for working with AI agents on Windows: a Spotlight-style bar to ask, find and resume sessions, start one in a project folder with the prompt already typed, and get a notice when a session finishes.',
      points: ['Global hotkey palette, single 250 KB executable', 'Searches session titles, folders and everything typed in them', 'Overview of open sessions across terminal tabs'] },
    pt: { title: 'Portable Claude', kicker: 'Privado · Ferramenta pessoal',
      desc: 'App de bandeja pra trabalhar com agente de IA no Windows: uma barra estilo Spotlight pra perguntar, achar e retomar sessão, abrir uma na pasta do projeto com o prompt já digitado e avisar quando uma termina.',
      points: ['Paleta com atalho global, um executável de 250 KB', 'Busca no título, na pasta e em tudo que foi digitado na sessão', 'Visão geral das sessões abertas nas abas do terminal'] }
  },
  {
    id: 'rl-bot', cat: 'ai', art: 'graph', hue: 318, private: true,
    tags: ['C++', 'Reinforcement learning', 'PyTorch'],
    en: { title: 'Rocket League 2v2 Bot', kicker: 'Private · Personal R&amp;D',
      desc: 'A 2v2 Rocket League bot trained with reinforcement learning. It starts by distilling a pretrained 1v1 bot as the teacher, then trains in phases with all the machine\'s compute on one agent.',
      points: ['Training framework, simulator and visualiser in one repo', 'Teacher distillation before self-play', 'Training phases picked from a menu'] },
    pt: { title: 'Bot de Rocket League 2v2', kicker: 'Privado · P&amp;D pessoal',
      desc: 'Bot de Rocket League pra 2v2 treinado com aprendizado por reforço. Começa destilando um bot 1v1 já treinado, que serve de professor, e depois treina em fases com todo o processamento da máquina num agente só.',
      points: ['Framework de treino, simulador e visualizador no mesmo repo', 'Destilação do professor antes do self-play', 'Fases de treino escolhidas num menu'] }
  },

  /* ───────── Games ───────── */
  {
    id: 'john-doe', cat: 'games', art: 'radar', hue: 262, private: true, featured: true,
    tags: ['Unreal Engine 5', 'C++', 'Slate', 'Python'],
    en: { title: 'John Doe', kicker: 'Private · In development',
      desc: 'A first-person investigation game in Unreal Engine 5. Each chapter has a present-day case and a medieval one inside the detective\'s Memory Palace, and ends with a debate in the closing arguments.',
      points: ['Playable prologue with cutscenes, opening and title screen', 'Deduction as floating thoughts you aim at, locked on the evidence', 'UI identity between old and new: notebook and tablet'] },
    pt: { title: 'John Doe', kicker: 'Privado · Em desenvolvimento',
      desc: 'Jogo de investigação em primeira pessoa na Unreal Engine 5. Cada capítulo tem um caso no presente e outro medieval dentro do Palácio da Memória do detetive, e termina num debate nas alegações finais.',
      points: ['Prólogo jogável com cutscenes, abertura e tela inicial', 'Dedução como pensamentos flutuando que você mira, presos à evidência', 'Identidade de UI entre o antigo e o novo: caderno e tablet'] }
  },
  {
    id: 'obituario', cat: 'games', art: 'grid', hue: 330, private: true,
    tags: ['TypeScript', 'React', 'Node.js', 'Vitest'],
    en: { title: 'Obituário', kicker: 'Private · Party game',
      desc: 'A deduction party game for 2 to 8 players: the TV shows the city, each phone shows your secret role and hand, and every choice of the night resolves at once. The Task Force has fourteen nights to find the Scribe.',
      points: ['Rules engine separate from the server, specified by the manual', 'The TV shows what happened and where, never who', 'Anonymous typewriter-key pawns mixed with NPCs'] },
    pt: { title: 'Obituário', kicker: 'Privado · Jogo de festa',
      desc: 'Jogo de dedução de festa, de 2 a 8 jogadores: a TV mostra a cidade, o celular mostra seu cargo secreto e sua mão, e todas as escolhas da noite se resolvem juntas. A Força-Tarefa tem catorze noites pra achar o Escriba.',
      points: ['Motor de regras separado do servidor, especificado pelo manual', 'A TV mostra o quê e onde, nunca quem', 'Peões anônimos de tecla de máquina de escrever, misturados com NPCs'] }
  },
  {
    id: 'isekai-mahou', cat: 'games', art: 'stack', hue: 290, repo: 'Minecraft_Mod',
    tags: ['Java 21', 'NeoForge', 'GeckoLib', 'Minecraft'],
    en: { title: 'Isekai Mahou', kicker: 'Open source · Minecraft mod',
      desc: 'A magic RPG mod for Minecraft 1.21.1: spells built from glyphs, elemental ranks, trial chambers with waves and bosses, cities, dimensions and a world lore you only read if you want to.',
      points: ['Programmable spells: beam, then zone where it hits', 'Trial chambers you enter with friends', 'Quest tracker, guild, grimoire and in-game encyclopedia'] },
    pt: { title: 'Isekai Mahou', kicker: 'Open source · Mod de Minecraft',
      desc: 'Mod de RPG de magia pro Minecraft 1.21.1: magias montadas com glifos, ranks elementais, câmaras de provação com ondas e chefes, cidades, dimensões e uma lore que só lê quem quiser.',
      points: ['Magias programáveis: feixe e, ao acertar, zona no ponto', 'Câmaras de provação pra entrar com os amigos', 'Rastreador de missões, guilda, grimório e enciclopédia no jogo'] }
  },

  /* ───────── Web & Open source ───────── */
  {
    id: 'sabado-games', cat: 'games', art: 'grid', hue: 290, featured: true,
    image: 'assets/img/sabado-games.jpg', live: 'https://sabadogames.app', repo: 'SabadoGamesForUS',
    tags: ['React', 'TypeScript', 'Django', 'PostgreSQL'],
    en: { title: 'Sábado Games', kicker: 'Open source · Live',
      desc: 'Party games for the group: the TV is the board, every phone is a controller. Scan, type a nickname and play, no account and no password. The current season is a Halloween one, "Noite do Terror".',
      points: ['Up to 15 players on one TV, phones as controllers', '10 games in the catalogue, with rooms joined by code', 'Scares measured for photosensitivity safety on a living-room TV'] },
    pt: { title: 'Sábado Games', kicker: 'Open source · No ar',
      desc: 'Jogo de festa pra galera: a TV é o tabuleiro e o celular vira controle. Lê o QR, põe um apelido e joga, sem conta e sem senha. A temporada agora é a de Halloween, "Noite do Terror".',
      points: ['Até 15 jogadores numa TV, celulares como controle', '10 jogos no catálogo, com salas por código', 'Sustos medidos para fotossensibilidade numa TV de sala'] }
  },
  {
    id: 'forja-de-herois', cat: 'web', art: 'terminal', hue: 262, featured: true,
    image: 'assets/img/rpg-dd5e.jpg', live: 'https://rpg-d-d-5e-fichas-easy.vercel.app', repo: 'RPG-D-D-5e-fichas-Easy',
    tags: ['React', 'Vite', 'Django', 'DRF'],
    en: { title: 'Forja de Heróis (D&amp;D 5e)', kicker: 'Open source · Live',
      desc: 'D&amp;D 5e character sheets with accounts, campaigns and a game master panel, plus a public TV screen showing animated HP, conditions and initiative for the whole table.',
      points: ['Declarative progression engine for all 12 PHB classes', 'Level-up approval workflow between player and DM', 'Public TV screen built for 1080p at 2–3 m'] },
    pt: { title: 'Forja de Heróis (D&amp;D 5e)', kicker: 'Open source · No ar',
      desc: 'Fichas de D&amp;D 5e com contas, campanhas e painel do mestre, além de um telão público com HP animado, condições e iniciativa para a mesa inteira.',
      points: ['Engine de progressão declarativa para as 12 classes do PHB', 'Fluxo de aprovação de nível entre jogador e mestre', 'Telão público pensado para 1080p a 2–3 m'] }
  },
  {
    id: 'fate-forge', cat: 'web', art: 'stack', hue: 300, repo: 'RPG-FATE-FICHAEREGISTRO',
    tags: ['React', 'Django', 'Python'],
    en: { title: 'FATE Forge', kicker: 'Open source',
      desc: 'A FATE Accelerated system with hidden attributes for anime campaigns (JoJo, JJK, Bleach): players see their dice, the master sees everything behind the screen.',
      points: ['Six hidden attributes visible only to the master', 'Casino-style FATE dice roll with Fate Points', 'Inventory, item trades, NPCs and image projection'] },
    pt: { title: 'FATE Forge', kicker: 'Open source',
      desc: 'Sistema de FATE Acelerado com atributos ocultos para campanhas de anime (JoJo, JJK, Bleach): o jogador vê seus dados, o mestre vê tudo atrás do escudo.',
      points: ['Seis atributos ocultos, visíveis só para o mestre', 'Rolagem de dados FATE estilo cassino com Fate Points', 'Inventário, troca de itens, NPCs e projeção de imagens'] }
  },
  {
    id: 'deckbuilder', cat: 'web', art: 'stack', hue: 248,
    image: 'assets/img/mtg-deckbuilder.jpg', repo: 'MTG-DeckBuilder',
    tags: ['Node.js', 'Express', 'Scryfall API', 'Vanilla JS'],
    en: { title: 'MTG Deck Builder', kicker: 'Open source',
      desc: 'A local Magic: The Gathering deck builder and collection manager on top of the Scryfall API, with Commander colour identity, combo detection and a clickable mana curve.',
      points: ['Combo detection, including combos 1–2 cards away', 'Real Commander support with colour-identity checks', 'Collection tracking, price comparison and PT-BR card search'] },
    pt: { title: 'MTG Deck Builder', kicker: 'Open source',
      desc: 'Deck builder e controle de coleção de Magic que roda local, em cima da API do Scryfall. Tem identidade de cor de Commander, detecção de combo e curva de mana clicável.',
      points: ['Detecção de combos, inclusive os que faltam 1–2 cartas', 'Commander de verdade com checagem de identidade de cor', 'Coleção, comparação de preços e busca de cartas em PT-BR'] }
  },
  {
    id: 'iasd', cat: 'web', art: 'grid', hue: 280, repo: 'SITE-IASD',
    tags: ['TypeScript', 'React', 'Django', 'PWA'],
    en: { title: 'IASD Gestão', kicker: 'Open source · Non-profit',
      desc: 'A non-profit web app for organising churches: events with approval flows, groups with chat and polls, elders voting on agenda items, and a digital calendar for every member.',
      points: ['Event proposals approved by elders, with recurrence', 'Secret ballots, quorum and auto-applied decisions', 'Installable PWA designed for older users: big buttons, high contrast'] },
    pt: { title: 'IASD Gestão', kicker: 'Open source · Beneficente',
      desc: 'Webapp beneficente para organizar igrejas: eventos com fluxo de aprovação, grupos com chat e enquetes, anciões votando pautas e uma agenda digital para todos os membros.',
      points: ['Eventos propostos e aprovados pelos anciões, com recorrência', 'Voto secreto, quórum e decisões aplicadas automaticamente', 'PWA instalável pensado para anciões: botões grandes, alto contraste'] }
  },
  {
    id: 'pharmacy-hackathon', cat: 'web', art: 'graph', hue: 326, repo: 'CRUZ',
    tags: ['TypeScript', 'React', 'Django', 'Hackathon'],
    en: { title: 'CRUZ', kicker: 'Open source · Hackathon',
      desc: 'Built at the Cruzeiro do Sul hackathon: a pharmacy platform, from an empty repo to a working demo during the event.',
      points: ['Front em React/TypeScript, API em Django', 'Apresentado ao vivo no fim do evento'] },
    pt: { title: 'CRUZ', kicker: 'Open source · Hackathon',
      desc: 'Feito no hackathon da Cruzeiro do Sul: plataforma pra farmácia, do repositório vazio ao demo funcionando dentro do evento.',
      points: ['Front em React/TypeScript, API em Django', 'Apresentado ao vivo no fim do evento'] }
  }
];

/* ───────────────────────── Writing (LinkedIn posts) ───────────────────────── */

const POSTS = [
  {
    hue: 268,
    pt: { t: 'Ninguém protege o que não sabe que tem.', d: 'Gestão de vulnerabilidades começa por visibilidade: inventário é controle de segurança, exposição pesa mais que quantidade e todo ativo precisa de um dono.', tags: ['Gestão de vulnerabilidades', 'CISO'] },
    en: { t: "Nobody protects what they don't know they have.", d: 'Vulnerability management starts with visibility: inventory is a security control, exposure matters more than volume and every asset needs an owner.', tags: ['Vulnerability management', 'CISO'] }
  },
  {
    hue: 300,
    pt: { t: 'O atacante não espera a janela de manutenção.', d: 'Vulnerabilidade crítica explorada ativamente em equipamento de borda não é item de backlog. É decisão de risco, e quem decide é a liderança.', tags: ['Risco', 'Liderança'] },
    en: { t: "Attackers don't wait for the maintenance window.", d: "An actively exploited critical flaw in an edge device isn't a backlog item. It's a risk decision, and leadership owns it.", tags: ['Risk', 'Leadership'] }
  },
  {
    hue: 330,
    pt: { t: 'O risco cibernético nem sempre vem de fora.', d: 'Crachás emprestados, senhas compartilhadas, acessos não revogados: segurança começa na tecnologia, mas depende de processos, pessoas e cultura.', tags: ['Ameaças internas', 'Acessos'] },
    en: { t: "Cyber risk doesn't always come from outside.", d: 'Borrowed badges, shared passwords, access never revoked: security starts with technology but depends on process, people and culture.', tags: ['Insider threats', 'Access control'] }
  },
  {
    hue: 250,
    pt: { t: '2027: dados viram um novo modelo de risco.', d: 'Pipelines com IA, agentes e serviços conversando entre si ampliam a superfície de ataque. Ganha o pipeline confiável, não o mais rápido.', tags: ['Engenharia de dados', 'IA'] },
    en: { t: '2027: data becomes a new risk model.', d: "AI-powered pipelines and agents talking to services widen the attack surface. The trustworthy pipeline wins, not the fastest one.", tags: ['Data engineering', 'AI'] }
  },
  {
    hue: 284,
    pt: { t: '“Eu ainda não sei fazer. Mas eu descubro.”', d:'Como CEO, valorizo curiosidade e pensamento analítico acima de domínio de uma única ferramenta. A técnica se aprende; a vontade de resolver, não.', tags: ['Carreira', 'Liderança'] },
    en: { t: '“I don\'t know how yet. But I\'ll find out.”', d:'As a CEO, I value curiosity and analytical thinking over mastery of a single tool. Technique can be learned; the drive to solve problems can\'t.', tags: ['Career', 'Leadership'] }
  }
];

/* ───────────────────────── Offline (Instagram / profile) ───────────────────────── */

const HOBBIES = [
  { e: '🤿', pt: 'Mergulho',            en: 'Scuba diving' },
  { e: '🎸', pt: 'Violão',              en: 'Guitar' },
  { e: '🐉', pt: 'RPG de mesa · mestre', en: 'Tabletop RPG · GM' },
  { e: '🃏', pt: 'Magic: The Gathering', en: 'Magic: The Gathering' },
  { e: '🎭', pt: 'Cosplay',             en: 'Cosplay' },
  { e: '✈️', pt: 'Viagens',             en: 'Travel' },
  { e: '🐶', pt: 'Pets',                en: 'Pets' },
  { e: '☕', pt: 'Café (muito)',        en: 'Coffee (a lot)' }
];

/* Fallback for the GitHub section when the API is rate-limited or offline. */
const GITHUB_FALLBACK = [
  { name: 'SabadoGamesForUS',        lang: 'TypeScript', desc: { pt: 'Jogos de festa na TV com o celular de controle.', en: 'Party games on the TV with phones as controllers.' } },
  { name: 'RPG-D-D-5e-fichas-Easy',  lang: 'JavaScript', desc: { pt: 'Forja de Heróis: fichas de D&D 5e com telão.', en: 'Forja de Heróis: D&D 5e sheets with a TV screen.' } },
  { name: 'Minecraft_Mod',           lang: 'Java',       desc: { pt: 'Isekai Mahou: mod de RPG de magia pro Minecraft.', en: 'Isekai Mahou: a magic RPG mod for Minecraft.' } },
  { name: 'MTG-DeckBuilder',         lang: 'JavaScript', desc: { pt: 'Deck builder de Magic com combos e coleção.', en: 'Magic deck builder with combos and collection.' } },
  { name: 'SpriteSheetCreator_WithAI', lang: 'Python',   desc: { pt: 'Spritesheets com IA rodando 100% local.', en: 'Sprite sheets with 100% local AI.' } },
  { name: 'SITE-IASD',               lang: 'Python',     desc: { pt: 'Gestão de igrejas, open source.', en: 'Open-source church management.' } },
  { name: 'RPG-FATE-FICHAEREGISTRO', lang: 'Python',     desc: { pt: 'FATE Forge: mesa do mestre.', en: 'FATE Forge: game master table.' } }
];

/* ───────────────────────── Interface strings ───────────────────────── */

const I18N = {
  pt: {
    'meta.title': 'Renan Pontes · CEO da Request.Coffee e da Request Solutions · segurança ofensiva e forense',
    'skip': 'Pular para o conteúdo',
    'nav.about': 'Sobre', 'nav.venture': 'Empresas', 'nav.journey': 'Trajetória', 'nav.projects': 'Projetos',
    'nav.skills': 'Stack', 'nav.education': 'Formação', 'nav.contact': 'Contato', 'nav.cv': 'CV',
    'hero.status': 'CEO e co-fundador · Request.Coffee e Request Solutions',
    'hero.tagline': 'Comecei na perícia digital, hoje toco duas empresas. Ensino gente a atacar e escrevo software que aguenta ataque.',
    'hero.roles': ['ethical hacker virou CEO', 'forense digital e resposta a incidente', 'OSINT e threat intel', 'software seguro', 'CTF e treinamento'],
    'hero.lede': '',
    'hero.ctaWork': 'Ver projetos', 'hero.ctaCv': 'Baixar CV', 'hero.ctaTalk': 'Falar comigo',
    'hero.location': 'São Paulo, Brasil',
    'stats.years': 'anos em segurança', 'stats.repos': 'repositórios', 'stats.projects': 'projetos no portfólio', 'stats.rank': 'cyber no Brasil',
    'about.title': 'Sobre', 'about.sub': '',
    'about.p1': 'Passei os primeiros anos do lado de quem chega <strong>depois</strong> do ataque: servidor criptografado por ransomware, dado vazado, cliente querendo saber o que aconteceu e se dá pra provar.',
    'about.p2': 'Foi isso que me levou pro código. Na Ventura, além da perícia, comecei a escrever as ferramentas de detecção (Python, regex, alerta em cima de log do CloudTrail). Depois passei um tempo na LIT fazendo investigação e inteligência.',
    'about.p3': 'Em 2025 abri a Request com o Marcelo, e hoje ela são duas: a <strong>Request.Coffee</strong>, de CTF, treinamento de segurança ofensiva e eventos, e a <strong>Request Solutions</strong>, que faz software sob medida pra quem precisa que o sistema não vire o próximo caso de perícia.',
    'about.p4': 'No tempo livre eu faço coisa pra mesa de RPG, jogo (Unreal, Minecraft, jogo de festa pros sábados com os amigos), servidor MCP pra IA mexer nas ferramentas que eu uso e uns experimentos com IA rodando local.',
    'term.hint': 'é um terminal de verdade: <kbd>help</kbd>, ou <kbd>n</kbd> se quiser ver uma coisa',
    'venture.title': 'Empresas', 'venture.sub': '',
    'venture.role': 'CEO e co-fundador',
    'venture.award': 'Top 5 em cibersegurança no Brasil pela The Manifest',
    'venture.desc': 'Empresa de segurança que eu fundei com o Marcelo Barranco em 2025. É a parte de CTF, treinamento e comunidade: laboratório de CTF próprio (com patente depositada), cursos de segurança ofensiva e eventos com SENAI e lideranças de tecnologia.',
    'venture.visit': 'request.coffee', 'venture.co': 'Sócios: Marcelo Rabello Barranco e Ricardo Passantino Rabello.',
    'sol.desc': 'A outra metade da Request: software sob medida pra empresa. Fundei com o Marcelo Barranco, e é dela que saem os sistemas de cliente que aparecem em Projetos.', 'sol.co': 'Sócio: Marcelo Rabello Barranco.', 'sol.see': 'Ver projetos de cliente', 'sol.soon': 'site em breve',
    'venture.events': 'Eventos', 'venture.follow': 'Request nas redes',
    'journey.title': 'Trajetória', 'journey.sub': '',
    'journey.now': 'atual', 'journey.present': 'hoje',
    'projects.title': 'Projetos', 'projects.sub': '',
    'projects.lede': 'Trabalho de cliente é da Request Solutions e aparece sem nome, sem link e sem dado real. CTF e evento são da Request.Coffee. O resto é meu, e o que é aberto tem link pro código.',
    'filter.all': 'Todos', 'filter.security': 'Segurança', 'filter.enterprise': 'Clientes', 'filter.ai': 'IA', 'filter.games': 'Jogos', 'filter.web': 'Open source',
    'card.private': 'Confidencial', 'card.source': 'Código', 'card.featured': 'Destaque', 'card.live': 'No ar', 'card.more': 'Detalhes',
    'modal.close': 'Fechar', 'modal.stack': 'Stack', 'modal.highlights': 'O que tem',
    'modal.confidential': 'Projeto confidencial. Não divulgo cliente, código nem dado; aqui só o problema, a stack e o que saiu.',
    'skills.title': 'Stack', 'skills.sub': '',
    'skills.specialties': 'Especialidades', 'skills.languages': 'Linguagens', 'skills.web': 'Web e backend', 'skills.infra': 'Dados, infra e IA',
    'skills.tools': 'Ferramentas', 'skills.soft': 'Competências', 'skills.assess': 'avaliações de competência do LinkedIn',
    'edu.title': 'Formação', 'edu.sub': '', 'edu.current': 'cursando', 'edu.langs': 'Idiomas',
    'writing.title': 'O que eu escrevo no LinkedIn', 'writing.sub': '',
    'writing.read': 'Ler no LinkedIn', 'writing.follow': 'Me segue lá',
    'gh.title': 'GitHub', 'gh.sub': '',
    'gh.repos': 'repositórios públicos', 'gh.followers': 'seguidores', 'gh.since': 'no GitHub desde', 'gh.recent': 'Mexidos recentemente',
    'gh.profile': 'Perfil no GitHub', 'gh.snake': 'Snake roxa comendo minhas contribuições',
    'gh.updated': 'atualizado', 'gh.private': 'A maior parte do código que escrevo fica em repositório privado da Request Solutions, da Request.Coffee ou meu. Aqui é o que dá pra mostrar.',
    'offline.title': 'Fora do terminal', 'offline.sub': '',
    'offline.quote': 'Onde há uma vontade forte, não pode haver grandes dificuldades.',
    'offline.note': 'Forja de Heróis, FATE Forge, MTG Deck Builder e Sábado Games saíram daqui.',
    'contact.title': 'Contato', 'contact.sub': 'contato',
    'contact.lede': 'Treinamento, CTF pro seu evento, software sob medida, ou só pra trocar ideia sobre segurança. Manda e-mail que eu respondo.',
    'form.name': 'Seu nome', 'form.topic': 'Assunto', 'form.msg': 'Mensagem', 'form.send': 'Abrir no meu e-mail',
    'form.topics': ['Treinamento e CTF', 'Palestra ou evento', 'Desenvolvimento de software', 'Parceria', 'Outro assunto'],
    'form.note': 'O site não envia nada. O botão só abre seu app de e-mail com a mensagem pronta.',
    'form.placeholder': 'Conta o que você precisa',
    'contact.copy': 'Copiar e-mail', 'contact.copied': 'E-mail copiado',
    'foot.thanks': 'Valeu pela visita!', 'foot.built': 'Feito na mão, sem framework e sem rastreamento.', 'foot.top': 'Voltar ao topo',
    'cv.web': 'versão web',
    'hero.asciiHint': 'passa o mouse', 'hero.asciiHintTouch': 'toca na foto',
    'hero.k.base': 'base', 'hero.k.time': 'aqui agora', 'hero.k.status': 'status', 'hero.k.now': 'trabalho',
    'hero.v.status': 'aceitando projetos',
    'term.focus': 'foca aqui',
    'projects.open': 'abrir', 'projects.empty': 'nada aqui ainda.',
    'skills.play': 'pode arrastar e jogar os ícones.', 'skills.shake': 'sacudir',
    'contact.big': 'Bora<br>conversar?',
    'projects.cards': 'cards', 'projects.list': 'lista'
  },
  en: {
    'meta.title': 'Renan Pontes · CEO of Request.Coffee and Request Solutions · offensive security and forensics',
    'skip': 'Skip to content',
    'nav.about': 'About', 'nav.venture': 'Companies', 'nav.journey': 'Journey', 'nav.projects': 'Projects',
    'nav.skills': 'Stack', 'nav.education': 'Education', 'nav.contact': 'Contact', 'nav.cv': 'CV',
    'hero.status': 'CEO and co-founder · Request.Coffee and Request Solutions',
    'hero.tagline': 'I started in digital forensics and now run two companies. I teach people to attack and write software that holds up when attacked.',
    'hero.roles': ['ethical hacker turned CEO', 'digital forensics and incident response', 'OSINT and threat intel', 'secure software', 'CTF and training'],
    'hero.lede': '',
    'hero.ctaWork': 'See projects', 'hero.ctaCv': 'Download CV', 'hero.ctaTalk': 'Get in touch',
    'hero.location': 'São Paulo, Brazil',
    'stats.years': 'years in security', 'stats.repos': 'repositories', 'stats.projects': 'portfolio projects', 'stats.rank': 'cyber in Brazil',
    'about.title': 'About', 'about.sub': '',
    'about.p1': 'I spent my first years on the side that shows up <strong>after</strong> the attack: servers encrypted by ransomware, leaked data, a client wanting to know what happened and whether it can be proven.',
    'about.p2': 'That is what pulled me into code. At Ventura, alongside the forensics work, I started writing the detection tooling (Python, regex, alerts on CloudTrail logs). Then I spent a while at LIT doing investigations and intelligence.',
    'about.p3': 'In 2025 I started Request with Marcelo, and today it is two companies: <strong>Request.Coffee</strong>, for CTFs, offensive security training and events, and <strong>Request Solutions</strong>, which builds custom software for people who need their system not to become the next forensics case.',
    'about.p4': 'In my spare time I build things for my RPG table, games (Unreal, Minecraft, party games for Saturday nights with friends), MCP servers so AI can drive the tools I use, and some experiments with AI running locally.',
    'term.hint': "it's a real terminal: <kbd>help</kbd>, or <kbd>n</kbd> if you want to see something",
    'venture.title': 'Companies', 'venture.sub': '',
    'venture.role': 'CEO and co-founder',
    'venture.award': 'Top 5 cybersecurity company in Brazil by The Manifest',
    'venture.desc': 'A security company I co-founded with Marcelo Barranco in 2025. It is the CTF, training and community side: our own CTF lab (patent filed), offensive security courses, and events with SENAI and tech leadership.',
    'venture.visit': 'request.coffee', 'venture.co': 'Partners: Marcelo Rabello Barranco and Ricardo Passantino Rabello.',
    'sol.desc': 'The other half of Request: custom software for companies. I co-founded it with Marcelo Barranco, and it is where the client systems in Projects come from.', 'sol.co': 'Partner: Marcelo Rabello Barranco.', 'sol.see': 'See client projects', 'sol.soon': 'site coming soon',
    'venture.events': 'Events', 'venture.follow': 'Request online',
    'journey.title': 'Journey', 'journey.sub': '',
    'journey.now': 'current', 'journey.present': 'now',
    'projects.title': 'Projects', 'projects.sub': '',
    'projects.lede': 'Client work belongs to Request Solutions and shows up with no name, no link and no real data. CTFs and events are Request.Coffee. The rest is mine, and the open parts link to the code.',
    'filter.all': 'All', 'filter.security': 'Security', 'filter.enterprise': 'Clients', 'filter.ai': 'AI', 'filter.games': 'Games', 'filter.web': 'Open source',
    'card.private': 'Confidential', 'card.source': 'Source', 'card.featured': 'Featured', 'card.live': 'Live', 'card.more': 'Details',
    'modal.close': 'Close', 'modal.stack': 'Stack', 'modal.highlights': "What's in it",
    'modal.confidential': "Confidential project. I don't share the client, code or data; only the problem, the stack and the result.",
    'skills.title': 'Stack', 'skills.sub': '',
    'skills.specialties': 'Specialties', 'skills.languages': 'Languages', 'skills.web': 'Web and backend', 'skills.infra': 'Data, infra and AI',
    'skills.tools': 'Tools', 'skills.soft': 'Skills', 'skills.assess': 'LinkedIn skill assessments',
    'edu.title': 'Education', 'edu.sub': '', 'edu.current': 'in progress', 'edu.langs': 'Languages',
    'writing.title': 'What I write about on LinkedIn', 'writing.sub': '',
    'writing.read': 'Read on LinkedIn', 'writing.follow': 'Follow me there',
    'gh.title': 'GitHub', 'gh.sub': '',
    'gh.repos': 'public repositories', 'gh.followers': 'followers', 'gh.since': 'on GitHub since', 'gh.recent': 'Recently touched',
    'gh.profile': 'GitHub profile', 'gh.snake': 'Purple snake eating my contributions',
    'gh.updated': 'updated', 'gh.private': "Most of the code I write lives in private repos at Request Solutions, Request.Coffee or my own. This is what I can show.",
    'offline.title': 'Away from the terminal', 'offline.sub': '',
    'offline.quote': 'Where there is a strong will, there cannot be great difficulties.',
    'offline.note': 'Forja de Heróis, FATE Forge, MTG Deck Builder and Sábado Games all came from here.',
    'contact.title': 'Contact', 'contact.sub': 'contact',
    'contact.lede': "Training, a CTF for your event, custom software, or just to talk security. Email me and I'll answer.",
    'form.name': 'Your name', 'form.topic': 'Topic', 'form.msg': 'Message', 'form.send': 'Open in my email app',
    'form.topics': ['Training and CTF', 'Talk or event', 'Software development', 'Partnership', 'Something else'],
    'form.note': "The site doesn't send anything. The button just opens your email app with the message filled in.",
    'form.placeholder': 'Tell me what you need',
    'contact.copy': 'Copy email', 'contact.copied': 'Email copied',
    'foot.thanks': 'Thanks for stopping by!', 'foot.built': 'Hand-made, no framework, no tracking.', 'foot.top': 'Back to top',
    'cv.web': 'web version',
    'hero.asciiHint': 'hover it', 'hero.asciiHintTouch': 'tap the photo',
    'hero.k.base': 'based in', 'hero.k.time': 'my time', 'hero.k.status': 'status', 'hero.k.now': 'work',
    'hero.v.status': 'taking projects',
    'term.focus': 'to focus',
    'projects.open': 'open', 'projects.empty': 'nothing here yet.',
    'skills.play': 'you can drag and throw the icons.', 'skills.shake': 'shake',
    'contact.big': "Let's<br>talk.",
    'projects.cards': 'cards', 'projects.list': 'list'
  }
};

/* Lines printed by the About terminal before it becomes interactive. */
const TERMINAL_INTRO = {
  pt: [
    ['cmd', 'whoami'],
    ['out', 'Renan Pontes, CEO e co-fundador da Request.Coffee e da Request Solutions'],
    ['cmd', 'cat perfil.yaml'],
    ['kv', 'base', 'São Paulo'],
    ['kv', 'caminho', 'perícia → engenharia → inteligência → Request'],
    ['kv', 'foco', '[pentest, DFIR, OSINT, software seguro]'],
    ['kv', 'estudando', 'Ciência da Computação @ Cruzeiro do Sul'],
    ['kv', 'idiomas', '[português, inglês]'],
    ['kv', 'status', 'aceitando projetos ☕']
  ],
  en: [
    ['cmd', 'whoami'],
    ['out', 'Renan Pontes, CEO and co-founder of Request.Coffee and Request Solutions'],
    ['cmd', 'cat profile.yaml'],
    ['kv', 'base', 'São Paulo'],
    ['kv', 'path', 'forensics → engineering → intelligence → Request'],
    ['kv', 'focus', '[pentest, DFIR, OSINT, secure software]'],
    ['kv', 'studying', 'Computer Science @ Cruzeiro do Sul'],
    ['kv', 'languages', '[Portuguese, English]'],
    ['kv', 'status', 'taking projects ☕']
  ]
};
