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
      pt: { t: 'Request Labs', d: 'Laboratórios CTF com cenários reais para treinar ataque e defesa em ambiente controlado. Plataforma própria e patenteada.', tag: 'Patente BR 10 2025 020197 6' },
      en: { t: 'Request Labs', d: 'CTF labs with real-world scenarios to train attack and defence in a controlled environment. Own, patented platform.', tag: 'Patent BR 10 2025 020197 6' }
    },
    {
      icon: 'shield', hue: 292,
      pt: { t: 'Consultoria', d: 'Pentest, SOC e DevSecOps com equipe sênior e atendimento em todo o Brasil.', tag: 'Pentest · SOC · DevSecOps' },
      en: { t: 'Consulting', d: 'Pentest, SOC and DevSecOps with a senior team, serving companies across Brazil.', tag: 'Pentest · SOC · DevSecOps' }
    },
    {
      icon: 'users', hue: 318,
      pt: { t: 'Comunidade & Eventos', d: 'Imersões práticas e encontros para técnicos e lideranças — SENAI, C-Levels, Mulheres em Tech.', tag: 'SENAI · Layers · CISO' },
      en: { t: 'Community & Events', d: 'Hands-on immersions and meetups for practitioners and leadership — SENAI, C-Levels, Women in Tech.', tag: 'SENAI · Layers · CISO' }
    },
    {
      icon: 'cap', hue: 250,
      pt: { t: 'Academy & CrackerRank', d: 'Treinamentos estruturados em cibersegurança e uma plataforma de desafios e competições.', tag: 'Em desenvolvimento' },
      en: { t: 'Academy & CrackerRank', d: 'Structured cybersecurity training and a challenge-and-competition platform.', tag: 'In development' }
    }
  ],
  events: [
    { date: '2025-09-25', url: 'https://www.linkedin.com/posts/request-coffee_senai-requestlabs-ciberseguranaexa-activity-7377445486254886913-A6FP', pt: { t: 'Imersão Request Labs no SENAI', d: 'CTF interativo, palestras e prática — com o prof. Tiago Demay, MSc.' }, en: { t: 'Request Labs immersion at SENAI', d: 'Interactive CTF, talks and hands-on practice — with Prof. Tiago Demay, MSc.' } },
    { date: '2026-05-07', pt: { t: 'Técnicos e Experts em Tecnologia', d: 'Encontro para profissionais técnicos e especialistas.' }, en: { t: 'Technical Experts meetup', d: 'A session for technical professionals and specialists.' } },
    { date: '2026-05-14', pt: { t: 'C-Levels em Geral', d: 'Lideranças executivas discutindo risco cibernético.' }, en: { t: 'C-Levels', d: 'Executive leadership discussing cyber risk.' } },
    { date: '2026-05-15', pt: { t: 'C-Levels — Mulheres em Tech', d: 'Lideranças femininas no setor de tecnologia.' }, en: { t: 'C-Levels — Women in Tech', d: 'Women leaders in the technology sector.' } },
    { date: '2026-09-28', pt: { t: 'Imersão Request no SENAI', d: 'Imersão prática em cibersegurança.' }, en: { t: 'Request immersion at SENAI', d: 'Hands-on cybersecurity immersion.' } }
  ],
  socials: [
    { id: 'instagram', label: '@request.coffee', url: 'https://www.instagram.com/request.coffee' },
    { id: 'linkedin',  label: 'Request.Coffee',  url: 'https://www.linkedin.com/company/request-coffee' },
    { id: 'github',    label: 'request-coffee',  url: 'https://github.com/request-coffee' },
    { id: 'whatsapp',  label: 'WhatsApp',        url: 'https://wa.me/5511993119429' }
  ]
};

/* ───────────────────────── Experience (LinkedIn) ───────────────────────── */
/* `end: null` means current. Durations are computed in app.js. */

const EXPERIENCE = [
  {
    id: 'request', start: '2025-08', end: null, hue: 268,
    company: 'Request.Coffee', url: 'https://request.coffee',
    pt: {
      role: 'CEO & Co-fundador', place: 'São Paulo · Híbrido',
      summary: 'Fundei a empresa do zero para unir desenvolvimento de software e segurança ofensiva — treinamentos de elite e software seguro sob medida.',
      points: [
        'Liderança estratégica: visão da empresa unindo desenvolvimento de software e segurança ofensiva.',
        'Programas de treinamento em Ethical Hacking, Pentest e Defensive Coding.',
        'Arquitetura de segurança: software seguro e ferramentas de segurança sob medida para clientes corporativos.',
        'Crescimento: parcerias e expansão no mercado de educação em cibersegurança.',
        'Request Labs: plataforma própria de CTF, com patente depositada.'
      ]
    },
    en: {
      role: 'CEO & Co-founder', place: 'São Paulo · Hybrid',
      summary: 'Built the company from the ground up to bridge software development and offensive security — elite training and custom secure software.',
      points: [
        "Strategic leadership: the company's vision bridges software development and offensive security.",
        'Training programmes in Ethical Hacking, Pentesting and Defensive Coding.',
        'Security architecture: secure software and custom security tooling for corporate clients.',
        'Growth: partnerships and expansion into the cybersecurity education market.',
        'Request Labs: an in-house CTF platform with a filed patent.'
      ]
    },
    tags: ['Leadership', 'Ethical Hacking', 'Pentest', 'Training', 'Secure Software']
  },
  {
    id: 'lit', start: '2024-05', end: '2024-12', hue: 288,
    company: 'LIT — Inteligência e Tecnologia',
    pt: {
      role: 'Investigative Analyst', place: 'São Paulo · Presencial',
      summary: 'Investigações de inteligência digital e identificação de ameaças com análise orientada por tecnologia.',
      points: [
        'Investigações de alto nível focadas em inteligência digital e identificação de ameaças.',
        'Monitoramento e análise de conjuntos de dados complexos para relatórios investigativos.',
        'Documentação de inteligência para apoiar decisão e avaliação de risco.',
        'Otimizou fluxos de investigação com análise orientada por tecnologia, reduzindo o tempo até identificar ameaças críticas.'
      ]
    },
    en: {
      role: 'Investigative Analyst', place: 'São Paulo · On-site',
      summary: 'Digital-intelligence investigations and threat identification driven by technical analysis.',
      points: [
        'High-level investigations focused on digital intelligence and threat identification.',
        'Monitored and analysed complex data sets to surface patterns for investigative reports.',
        'Intelligence documentation supporting decision-making and risk assessment.',
        'Optimised investigation workflows with technology-driven analysis, cutting time-to-identify for critical threats.'
      ]
    },
    tags: ['OSINT', 'Threat Intelligence', 'Data Analysis', 'Reporting']
  },
  {
    id: 'ventura-dev', start: '2022-07', end: '2024-02', hue: 306,
    company: 'Ventura ERM',
    pt: {
      role: 'Software Engineer', place: 'São Paulo · Híbrido',
      summary: 'Engenharia de software com foco em segurança: automação de detecção e alertas em nuvem em tempo real.',
      points: [
        'Scripts em Python/RegEx para automatizar detecção de comportamento malicioso, análise de tráfego de firewall e monitoramento de IPs.',
        'Sistema de alertas integrado à AWS usando logs do CloudTrail para reportar ameaças de infraestrutura em tempo real.',
        'Sistema próprio de gestão de tarefas para fluxos de projeto, alocação de recursos e rastreio de evidências.',
        'Ciclo completo de desenvolvimento, QA, documentação e times ágeis multidisciplinares.'
      ]
    },
    en: {
      role: 'Software Engineer', place: 'São Paulo · Hybrid',
      summary: 'Security-minded software engineering: detection automation and real-time cloud alerting.',
      points: [
        'Python/RegEx tooling to automate detection of malicious behaviour, firewall traffic analysis and IP monitoring.',
        'AWS-integrated alerting built on CloudTrail logs to report infrastructure threats in real time.',
        'In-house task management system for project workflows, resource allocation and evidence tracking.',
        'Full-cycle development, QA, documentation and cross-functional Agile teams.'
      ]
    },
    tags: ['Python', 'RegEx', 'AWS CloudTrail', 'CloudFormation', 'Automation']
  },
  {
    id: 'ventura-forensics', start: '2021-07', end: '2024-02', hue: 330,
    company: 'Ventura ERM',
    pt: {
      role: 'Digital Forensics Analyst', place: 'São Paulo · Híbrido',
      summary: 'Resposta a incidentes e forense digital: ransomware, vazamentos de dados e evidência para processos judiciais.',
      points: [
        'Liderou a recuperação em ataques de ransomware de alta criticidade, restaurando sistemas criptografados e reduzindo o downtime.',
        'Identificou e recuperou dados exfiltrados em múltiplos casos, gerando evidência técnica decisiva para processos judiciais.',
        'Investigações de intrusão em Windows e Linux, com análise de logs de tráfego.',
        'Coleta, preservação e análise forense de servidores e redes com IPED e Magnet AXIOM.',
        'Análise de malware, OSINT e recuperação de dados com cadeia de custódia preservada.'
      ]
    },
    en: {
      role: 'Digital Forensics Analyst', place: 'São Paulo · Hybrid',
      summary: 'Incident response and digital forensics: ransomware, data breaches and evidence for legal proceedings.',
      points: [
        'Led recovery in high-criticality ransomware attacks, restoring encrypted systems and limiting downtime.',
        'Identified and recovered exfiltrated data across multiple cases, providing decisive evidence for court proceedings.',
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
    school: 'FIAP', start: '2023', end: '2027', current: true, hue: 330,
    pt: { degree: 'Bacharelado em Engenharia de Software', note: 'Desenvolvimento de websites e outros softwares · Machine Learning · PostgreSQL' },
    en: { degree: "Bachelor's in Software Engineering", note: 'Web and software development · Machine Learning · PostgreSQL' }
  },
  {
    school: 'Universidade Cruzeiro do Sul', start: '2025', end: '2029', current: true, hue: 268,
    pt: { degree: 'Bacharelado em Ciência da Computação', note: 'Hackathon Cruzeiro do Sul — plataforma de farmácia (CRUZ)' },
    en: { degree: "Bachelor's in Computer Science", note: 'Cruzeiro do Sul Hackathon — pharmacy platform (CRUZ)' }
  },
  {
    school: 'Cultura Inglesa', start: '2012', end: '2020', hue: 292,
    pt: { degree: 'Inglês', note: 'Oito anos de formação contínua no idioma' },
    en: { degree: 'English', note: 'Eight years of continuous language study' }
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
  { icon: 'crosshair', pt: { t: 'Ethical Hacking & Pentest',      d: 'Mentalidade ofensiva aplicada a achar a porta de entrada antes do atacante.' },
                     en: { t: 'Ethical Hacking & Pentest',      d: 'An offensive mindset applied to finding the way in before an attacker does.' } },
  { icon: 'search',   pt: { t: 'DFIR — Forense & Resposta',      d: 'Ransomware, intrusões e vazamentos: coleta, preservação e análise de evidências.' },
                     en: { t: 'DFIR — Forensics & Response',    d: 'Ransomware, intrusions and breaches: evidence collection, preservation and analysis.' } },
  { icon: 'globe',    pt: { t: 'OSINT & Threat Intelligence',    d: 'Coleta e correlação de fontes abertas para enxergar ameaças antes do incidente.' },
                     en: { t: 'OSINT & Threat Intelligence',    d: 'Collecting and correlating open sources to see threats before they become incidents.' } },
  { icon: 'code',     pt: { t: 'Desenvolvimento Seguro',         d: 'Software com segurança desde a arquitetura: secure coding e DevSecOps.' },
                     en: { t: 'Secure Software Development',    d: 'Software with security built into the architecture: secure coding and DevSecOps.' } },
  { icon: 'bug',      pt: { t: 'Malware & Cloud Security',       d: 'Análise de malware e detecção em nuvem com AWS CloudTrail.' },
                     en: { t: 'Malware & Cloud Security',       d: 'Malware analysis and cloud detection with AWS CloudTrail.' } },
  { icon: 'flag',     pt: { t: 'Treinamentos & CTF',             d: 'Programas que ensinam desenvolvedores e times de segurança a pensar como atacantes.' },
                     en: { t: 'Training & CTF',                 d: 'Programmes that teach developers and security teams to think like attackers.' } }
];

/* Icon ids map to files in assets/icons/<id>.svg (skillicons.dev, MIT). */
const STACK = [
  { key: 'languages', icons: [['py','Python'],['ts','TypeScript'],['js','JavaScript'],['c','C'],['java','Java'],['go','Go'],['bash','Bash'],['powershell','PowerShell'],['html','HTML'],['css','CSS']] },
  { key: 'web',       icons: [['react','React'],['nextjs','Next.js'],['vite','Vite'],['tailwind','Tailwind'],['threejs','Three.js'],['nodejs','Node.js'],['express','Express'],['django','Django'],['fastapi','FastAPI'],['flask','Flask']] },
  { key: 'infra',     icons: [['postgres','PostgreSQL'],['sqlite','SQLite'],['mongodb','MongoDB'],['docker','Docker'],['aws','AWS'],['linux','Linux'],['kali','Kali Linux'],['githubactions','GitHub Actions'],['vercel','Vercel'],['pytorch','PyTorch'],['git','Git']] }
];

const TOOLS = ['IPED', 'Magnet AXIOM', 'Kali Linux', 'AWS CloudTrail', 'AWS CloudFormation', 'RegEx', 'OSINT', 'SDR / RF', 'Stable Diffusion', 'ControlNet', 'LLM agents', 'ETL pipelines'];

const SOFT = {
  pt: ['Liderança', 'Treinamento e desenvolvimento', 'Gestão de projetos', 'Trabalho sob pressão', 'Atenção aos detalhes', 'Relacionamento interpessoal', 'Espírito de equipe', 'Criatividade', 'Disciplina', 'Foco', 'Gestão emocional', 'Engenharia social'],
  en: ['Leadership', 'Training & development', 'Project management', 'Working under pressure', 'Attention to detail', 'Interpersonal skills', 'Team spirit', 'Creativity', 'Discipline', 'Focus', 'Emotional management', 'Social engineering']
};

const ASSESSMENTS = ['Python', 'Linux'];   /* LinkedIn skill assessments passed */

/* ───────────────────────── Projects ───────────────────────── */
/*
  cat     : security | enterprise | ai | web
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
      desc: 'A dashboard that centralises open-source intelligence collection: gathers signals from multiple public sources, normalises them into a single schema and surfaces correlations an analyst would otherwise miss across dozens of tabs.',
      points: ['Multi-source collectors with rate-limit handling', 'Normalised entity model for cross-source correlation', 'Analyst dashboard with saved investigations'] },
    pt: { title: 'Plataforma de Inteligência OSINT', kicker: 'Privado · Produto pessoal',
      desc: 'Dashboard que centraliza a coleta de inteligência de fontes abertas: reúne sinais de várias fontes públicas, normaliza tudo em um schema único e evidencia correlações que o analista perderia em dezenas de abas.',
      points: ['Coletores multi-fonte com tratamento de rate limit', 'Modelo de entidades normalizado para correlação', 'Dashboard de analista com investigações salvas'] }
  },
  {
    id: 'request-cup', cat: 'security', art: 'graph', hue: 300,
    image: 'assets/img/request-cup.jpg', featured: true,
    tags: ['React', 'WebSocket', 'Real-time', 'Request.Coffee'],
    en: { title: 'Request Cup — Live CTF Arena', kicker: 'Request.Coffee · Labs',
      desc: 'A live competition platform built for Request.Coffee events: the organiser projects a room code on the big screen, players join from their phones, and the whole arena stays in sync in real time.',
      points: ['Room codes and instant join from any phone', 'Real-time state synced across every player', "Built for Cyber World Cup '26 events"] },
    pt: { title: 'Request Cup — Arena de CTF ao Vivo', kicker: 'Request.Coffee · Labs',
      desc: 'Plataforma de competição ao vivo feita para os eventos da Request.Coffee: o organizador projeta o código da sala no telão, os jogadores entram pelo celular e a arena inteira fica sincronizada em tempo real.',
      points: ['Código de sala e entrada instantânea pelo celular', 'Estado sincronizado em tempo real entre todos', "Feito para os eventos do Cyber World Cup '26"] }
  },
  {
    id: 'investigation-graph', cat: 'security', art: 'graph', hue: 268, private: true, featured: true,
    tags: ['Python', 'D3.js', 'Graph analysis'],
    en: { title: 'Investigation Graph Engine', kicker: 'Private · Analysis tooling',
      desc: 'Turns a flat pile of investigation records into an interactive graph — entities as nodes, relationships as edges — so the shape of a case becomes visible instead of buried in spreadsheets.',
      points: ['Entity/relationship extraction from raw records', 'Force-directed interactive exploration', 'Path finding between entities of interest'] },
    pt: { title: 'Motor de Grafos para Investigação', kicker: 'Privado · Ferramenta de análise',
      desc: 'Transforma uma pilha de registros de investigação em um grafo interativo — entidades como nós, relações como arestas — deixando visível a forma do caso em vez de enterrada em planilhas.',
      points: ['Extração de entidades e relações de registros brutos', 'Exploração interativa force-directed', 'Busca de caminhos entre entidades de interesse'] }
  },
  {
    id: 'sdr-toolkit', cat: 'security', art: 'wave', hue: 250,
    image: 'assets/img/sdr-toolkit.jpg', private: true, featured: true,
    tags: ['TypeScript', 'SDR', 'Signal processing'],
    en: { title: 'SDR Signal Analysis Toolkit', kicker: 'Private · Research',
      desc: 'A control and analysis interface for software-defined radio hardware: sweeps the spectrum, records captures and renders them as a live waterfall so unknown signals can be characterised.',
      points: ['Scripted spectrum sweeps with saved presets', 'Live waterfall and spectrogram rendering', 'Capture library with replay and annotation'] },
    pt: { title: 'Toolkit de Análise de Sinais SDR', kicker: 'Privado · Pesquisa',
      desc: 'Interface de controle e análise para hardware de rádio definido por software: varre o espectro, grava capturas e renderiza em waterfall ao vivo para caracterizar sinais desconhecidos.',
      points: ['Varreduras de espectro roteirizadas com presets', 'Waterfall e espectrograma em tempo real', 'Biblioteca de capturas com replay e anotação'] }
  },
  {
    id: 'fraud-detection', cat: 'security', art: 'shield', hue: 330,
    image: 'assets/img/fraud-portal.jpg', private: true, featured: true,
    tags: ['Python', 'Anomaly detection', 'Pandas'],
    en: { title: 'Internal Fraud Detection System', kicker: 'Private · Client project',
      desc: 'Detection and prevention of fraud committed from inside the organisation. Behavioural baselines per user, deviation scoring on sensitive operations and alerting before the loss is booked.',
      points: ['Per-user behavioural baselines', 'Risk scoring on sensitive transactions', 'Alert pipeline with analyst triage queue'] },
    pt: { title: 'Sistema de Detecção de Fraude Interna', kicker: 'Privado · Projeto de cliente',
      desc: 'Detecção e prevenção de fraudes cometidas dentro da própria organização. Baselines de comportamento por usuário, score de desvio em operações sensíveis e alerta antes do prejuízo ser contabilizado.',
      points: ['Baseline de comportamento por usuário', 'Score de risco em transações sensíveis', 'Pipeline de alertas com fila de triagem'] }
  },
  {
    id: 'osint-collectors', cat: 'security', art: 'flow', hue: 284, private: true,
    tags: ['JavaScript', 'Linux VPS', 'Automation'],
    en: { title: 'Distributed Collection Nodes', kicker: 'Private · Infrastructure',
      desc: 'The collection layer behind the OSINT platform: scheduled workers running on remote Linux nodes, each responsible for one source, reporting health back to a central queue.',
      points: ['Scheduled workers isolated per source', 'Health reporting and automatic restart', 'Central queue with retry and backoff'] },
    pt: { title: 'Nós de Coleta Distribuída', kicker: 'Privado · Infraestrutura',
      desc: 'A camada de coleta por trás da plataforma OSINT: workers agendados em nós Linux remotos, cada um responsável por uma fonte, reportando saúde para uma fila central.',
      points: ['Workers agendados e isolados por fonte', 'Report de saúde e restart automático', 'Fila central com retry e backoff'] }
  },
  {
    id: 'account-security', cat: 'security', art: 'shield', hue: 262, private: true,
    tags: ['Python', 'Auditing', 'Hardening'],
    en: { title: 'Digital Account Security Auditor', kicker: 'Private · Tooling',
      desc: 'Audits the security posture of digital accounts — exposure checks, weak configuration detection and a prioritised remediation list instead of a raw dump of findings.',
      points: ['Exposure and breach checks', 'Configuration weakness detection', 'Prioritised, actionable remediation report'] },
    pt: { title: 'Auditor de Segurança de Contas Digitais', kicker: 'Privado · Ferramenta',
      desc: 'Audita a postura de segurança de contas digitais — checagem de exposição, detecção de configuração fraca e lista priorizada de correções em vez de um despejo bruto de achados.',
      points: ['Checagem de exposição e vazamentos', 'Detecção de configuração fraca', 'Relatório de correção priorizado e acionável'] }
  },

  /* ───────── Enterprise ───────── */
  {
    id: 'security-ops-hub', cat: 'enterprise', art: 'grid', hue: 276,
    image: 'assets/img/ops-hub.jpg', private: true, featured: true,
    tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    en: { title: 'Unified Security Operations Hub', kicker: 'Private · Client project',
      desc: 'A private security company ran its operation across half a dozen disconnected tools. This is the single application that replaced them — one login, one data model, one place where every operational module lives.',
      points: ['Consolidated six internal tools into one platform', 'Role-based access across departments', 'Shared data model reused by every module'] },
    pt: { title: 'Núcleo Unificado de Operações de Segurança', kicker: 'Privado · Projeto de cliente',
      desc: 'Uma empresa de segurança privada tocava a operação em meia dúzia de ferramentas desconectadas. Este é o aplicativo único que substituiu todas — um login, um modelo de dados, um lugar para cada módulo operacional.',
      points: ['Consolidou seis ferramentas internas em uma plataforma', 'Controle de acesso por papel entre departamentos', 'Modelo de dados compartilhado entre os módulos'] }
  },
  {
    id: 'hiring-system', cat: 'enterprise', art: 'flow', hue: 296,
    image: 'assets/img/hiring-portal.jpg', private: true,
    tags: ['JavaScript', 'Node.js', 'Workflow'],
    en: { title: 'Hiring &amp; Onboarding System', kicker: 'Private · Client project',
      desc: 'Built to take the friction out of hiring new staff: candidate intake, document collection and validation, and a tracked approval flow that replaced a chain of paper forms and messages.',
      points: ['Candidate intake with document validation', 'Multi-step approval flow with audit trail', 'Cut manual paperwork out of every hire'] },
    pt: { title: 'Sistema de Contratação e Onboarding', kicker: 'Privado · Projeto de cliente',
      desc: 'Feito para tirar o atrito da contratação de novos funcionários: entrada de candidatos, coleta e validação de documentos e um fluxo de aprovação rastreado que substituiu uma corrente de formulários em papel e mensagens.',
      points: ['Entrada de candidatos com validação de documentos', 'Fluxo de aprovação em etapas com trilha de auditoria', 'Eliminou papelada manual em cada contratação'] }
  },
  {
    id: 'field-dashboard', cat: 'enterprise', art: 'grid', hue: 256,
    image: 'assets/img/field-dashboard.jpg', private: true,
    tags: ['JavaScript', 'Dashboards', 'Real-time'],
    en: { title: 'Field Operations Dashboard', kicker: 'Private · Client project',
      desc: 'Operational overview for teams working in the field — live status, activity history and the handful of numbers management actually checks, on one screen built for a wall display.',
      points: ['Live operational status at a glance', 'Historical activity and trend views', 'Designed for always-on wall displays'] },
    pt: { title: 'Dashboard de Operações em Campo', kicker: 'Privado · Projeto de cliente',
      desc: 'Visão operacional para equipes em campo — status ao vivo, histórico de atividade e os poucos números que a gestão realmente acompanha, em uma tela pensada para painel de parede.',
      points: ['Status operacional ao vivo em uma olhada', 'Visões de histórico e tendência', 'Pensado para telas de parede sempre ligadas'] }
  },
  {
    id: 'uptime-monitor', cat: 'enterprise', art: 'wave', hue: 312, private: true,
    tags: ['HTML', 'JavaScript', 'Monitoring'],
    en: { title: 'Camera Uptime Monitor', kicker: 'Private · Client project',
      desc: 'Deliberately simple: continuously pings a fleet of surveillance cameras and makes an offline device impossible to miss. Small tool, but the one that stops a blind spot going unnoticed for days.',
      points: ['Continuous reachability checks across the fleet', 'Immediate visual flag on any offline device', 'Zero-dependency, runs anywhere'] },
    pt: { title: 'Monitor de Disponibilidade de Câmeras', kicker: 'Privado · Projeto de cliente',
      desc: 'Deliberadamente simples: pinga continuamente uma frota de câmeras de vigilância e torna impossível não notar um dispositivo offline. Ferramenta pequena, mas é a que impede um ponto cego passar dias despercebido.',
      points: ['Checagem contínua de alcance em toda a frota', 'Sinalização visual imediata de dispositivo offline', 'Sem dependências, roda em qualquer lugar'] }
  },
  {
    id: 'records-pipeline', cat: 'enterprise', art: 'flow', hue: 244, private: true,
    tags: ['Python', 'ETL', 'Pandas'],
    en: { title: 'Public Records Data Pipeline', kicker: 'Private · Client project',
      desc: 'Monthly ingestion of public government datasets: fetch, clean, reconcile against previous cycles and publish a report the team can act on — replacing a manual download-and-spreadsheet routine.',
      points: ['Scheduled monthly ingestion and cleaning', 'Reconciliation against previous cycles', 'Automated reporting output'] },
    pt: { title: 'Pipeline de Dados de Registros Públicos', kicker: 'Privado · Projeto de cliente',
      desc: 'Ingestão mensal de bases públicas do governo: baixa, limpa, reconcilia com os ciclos anteriores e publica um relatório acionável — substituindo uma rotina manual de download e planilha.',
      points: ['Ingestão e limpeza mensais agendadas', 'Reconciliação com ciclos anteriores', 'Geração automatizada de relatórios'] }
  },

  /* ───────── AI & Automation ───────── */
  {
    id: 'ai-video', cat: 'ai', art: 'stack', hue: 288, private: true, featured: true,
    tags: ['Python', 'PyTorch', 'CogVideoX-5b-I2V', 'XTTS-v2'],
    en: { title: 'Modular AI Video Generator', kicker: 'Private · Personal R&amp;D',
      desc: 'An end-to-end generation pipeline that goes from a text prompt to a finished clip: image conditioning, image-to-video synthesis and voice synthesis, each stage swappable for a different model.',
      points: ['Text + image + audio in one modular pipeline', 'CogVideoX-5b-I2V for image-to-video synthesis', 'XTTS-v2 voice cloning for narration'] },
    pt: { title: 'Gerador de Vídeo com IA Modular', kicker: 'Privado · P&amp;D pessoal',
      desc: 'Pipeline de geração ponta a ponta que vai do prompt de texto ao clipe pronto: condicionamento por imagem, síntese image-to-video e síntese de voz, com cada etapa trocável por outro modelo.',
      points: ['Texto + imagem + áudio em um pipeline modular', 'CogVideoX-5b-I2V para síntese image-to-video', 'Clonagem de voz com XTTS-v2 para narração'] }
  },
  {
    id: 'spritesheet', cat: 'ai', art: 'stack', hue: 318,
    image: 'assets/img/spritesheet.jpg', repo: 'SpriteSheetCreator_WithAI',
    tags: ['Python', 'PyTorch', 'Stable Diffusion', 'ControlNet'],
    en: { title: 'SpriteSheet Creator with AI', kicker: 'Open source · 100% local AI',
      desc: 'Upload a base image of a character, pick an animation (walk, run, attack, jump…) and get a consistent sprite sheet — generated entirely on your own machine with open models.',
      points: ['IP-Adapter + fixed seed + ControlNet OpenPose for frame-to-frame consistency', 'Stable Diffusion 1.5 + LCM-LoRA for fast generation', 'Exports a JSON skeleton rig and body-part PNGs for any engine'] },
    pt: { title: 'SpriteSheet Creator com IA', kicker: 'Open source · IA 100% local',
      desc: 'Envie a imagem base de um personagem, escolha a animação (andar, correr, atacar, pular…) e receba um spritesheet consistente — gerado inteiramente na sua máquina com modelos abertos.',
      points: ['IP-Adapter + seed fixa + ControlNet OpenPose para consistência entre frames', 'Stable Diffusion 1.5 + LCM-LoRA para geração rápida', 'Exporta rig com esqueleto em JSON e partes do corpo em PNG'] }
  },
  {
    id: 'agent-plugin', cat: 'ai', art: 'terminal', hue: 272, private: true,
    tags: ['LLM agents', 'Tooling', 'Automation'],
    en: { title: 'Coding Agent Plugin', kicker: 'Private · Tooling',
      desc: 'A plugin that extends an AI coding agent with custom commands and workflows for my own stack — the repetitive parts of a task become one instruction instead of ten.',
      points: ['Custom commands wired to real workflows', 'Repeatable task automation', 'Built around day-to-day development friction'] },
    pt: { title: 'Plugin para Agente de Código', kicker: 'Privado · Ferramenta',
      desc: 'Plugin que estende um agente de código com comandos e fluxos customizados para a minha stack — as partes repetitivas de uma tarefa viram uma instrução em vez de dez.',
      points: ['Comandos customizados ligados a fluxos reais', 'Automação de tarefas repetíveis', 'Construído a partir do atrito do dia a dia'] }
  },

  /* ───────── Web & Open source ───────── */
  {
    id: 'sabado-games', cat: 'web', art: 'grid', hue: 290, featured: true,
    image: 'assets/img/sabado-games.jpg', live: 'https://sabadogames.app', repo: 'SabadoGamesForUS',
    tags: ['React', 'TypeScript', 'Django', 'PostgreSQL'],
    en: { title: 'Sábado Games', kicker: 'Open source · Live',
      desc: 'Party games for the whole group: the TV is the board, every phone is a controller. Scan, type a nickname and play — no account, no password. The current season is a Halloween edition, "Noite do Terror".',
      points: ['Up to 15 players on one TV, phones as controllers', '10 games in the catalogue, with rooms joined by code', 'Scares measured for photosensitivity safety on a living-room TV'] },
    pt: { title: 'Sábado Games', kicker: 'Open source · No ar',
      desc: 'Jogos de festa para a galera: a TV é o tabuleiro e cada celular vira controle. Escaneia, digita um apelido e joga — sem conta e sem senha. A temporada atual é a edição de Halloween, "Noite do Terror".',
      points: ['Até 15 jogadores numa TV, celulares como controle', '10 jogos no catálogo, com salas por código', 'Sustos medidos para fotossensibilidade numa TV de sala'] }
  },
  {
    id: 'forja-de-herois', cat: 'web', art: 'terminal', hue: 262, featured: true,
    image: 'assets/img/rpg-dd5e.jpg', live: 'https://rpg-d-d-5e-fichas-easy.vercel.app', repo: 'RPG-D-D-5e-fichas-Easy',
    tags: ['React', 'Vite', 'Django', 'DRF'],
    en: { title: 'Forja de Heróis — D&amp;D 5e', kicker: 'Open source · Live',
      desc: 'D&amp;D 5e character sheets with accounts, campaigns and a game master panel, plus a public TV screen showing animated HP, conditions and initiative for the whole table.',
      points: ['Declarative progression engine for all 12 PHB classes', 'Level-up approval workflow between player and DM', 'Public TV screen built for 1080p at 2–3 m'] },
    pt: { title: 'Forja de Heróis — D&amp;D 5e', kicker: 'Open source · No ar',
      desc: 'Fichas de D&amp;D 5e com contas, campanhas e painel do mestre, além de um telão público com HP animado, condições e iniciativa para a mesa inteira.',
      points: ['Engine de progressão declarativa para as 12 classes do PHB', 'Fluxo de aprovação de nível entre jogador e mestre', 'Telão público pensado para 1080p a 2–3 m'] }
  },
  {
    id: 'fate-forge', cat: 'web', art: 'stack', hue: 300, repo: 'RPG-FATE-FICHAEREGISTRO',
    tags: ['React', 'Django', 'Python'],
    en: { title: 'FATE Forge — Game Master Table', kicker: 'Open source',
      desc: 'A FATE Accelerated system with hidden attributes for anime campaigns (JoJo, JJK, Bleach): players see their dice, the master sees everything behind the screen.',
      points: ['Six hidden attributes visible only to the master', 'Casino-style FATE dice roll with Fate Points', 'Inventory, item trades, NPCs and image projection'] },
    pt: { title: 'FATE Forge — Mesa do Mestre', kicker: 'Open source',
      desc: 'Sistema de FATE Acelerado com atributos ocultos para campanhas de anime (JoJo, JJK, Bleach): o jogador vê seus dados, o mestre vê tudo atrás do escudo.',
      points: ['Seis atributos ocultos, visíveis só para o mestre', 'Rolagem de dados FATE estilo cassino com Fate Points', 'Inventário, troca de itens, NPCs e projeção de imagens'] }
  },
  {
    id: 'deckbuilder', cat: 'web', art: 'stack', hue: 248,
    image: 'assets/img/mtg-deckbuilder.jpg', repo: 'MTG-DeckBuilder',
    tags: ['Node.js', 'Express', 'Scryfall API', 'Vanilla JS'],
    en: { title: 'MTG Deck Builder', kicker: 'Open source',
      desc: 'A local, offline-friendly Magic: The Gathering deck builder and collection manager backed by the Scryfall API — with Commander colour identity, combo detection and a clickable mana curve.',
      points: ['Combo detection, including combos 1–2 cards away', 'Real Commander support with colour-identity checks', 'Collection tracking, price comparison and PT-BR card search'] },
    pt: { title: 'MTG Deck Builder', kicker: 'Open source',
      desc: 'Construtor de decks e gestor de coleção de Magic: The Gathering, local e offline-friendly, usando a API do Scryfall — com identidade de cor de Commander, detecção de combos e curva de mana clicável.',
      points: ['Detecção de combos, inclusive os que faltam 1–2 cartas', 'Commander de verdade com checagem de identidade de cor', 'Coleção, comparação de preços e busca de cartas em PT-BR'] }
  },
  {
    id: 'iasd', cat: 'web', art: 'grid', hue: 280, repo: 'SITE-IASD',
    tags: ['TypeScript', 'React', 'Django', 'PWA'],
    en: { title: 'IASD Gestão — Church Management', kicker: 'Open source · Non-profit',
      desc: 'A non-profit web app for organising churches: events with approval flows, groups with chat and polls, elders voting on agenda items, and a digital calendar for every member.',
      points: ['Event proposals approved by elders, with recurrence', 'Secret ballots, quorum and auto-applied decisions', 'Installable PWA designed for older users: big buttons, high contrast'] },
    pt: { title: 'IASD Gestão — Gestão de Igrejas', kicker: 'Open source · Beneficente',
      desc: 'Webapp beneficente para organizar igrejas: eventos com fluxo de aprovação, grupos com chat e enquetes, anciões votando pautas e uma agenda digital para todos os membros.',
      points: ['Eventos propostos e aprovados pelos anciões, com recorrência', 'Voto secreto, quórum e decisões aplicadas automaticamente', 'PWA instalável pensado para anciões: botões grandes, alto contraste'] }
  },
  {
    id: 'pharmacy-hackathon', cat: 'web', art: 'graph', hue: 326, repo: 'CRUZ',
    tags: ['TypeScript', 'React', 'Django', 'Hackathon'],
    en: { title: 'CRUZ — Pharmacy Platform', kicker: 'Open source · Hackathon',
      desc: 'Built under hackathon time pressure at Cruzeiro do Sul: a pharmacy-focused platform taken from an empty repo to a working demo inside the event window.',
      points: ['Concept to working demo within the event', 'Full-stack build under hard time constraints', 'Team delivery, shipped and demoed'] },
    pt: { title: 'CRUZ — Plataforma de Farmácia', kicker: 'Open source · Hackathon',
      desc: 'Construído sob pressão de tempo no hackathon da Cruzeiro do Sul: uma plataforma voltada a farmácia, do repositório vazio ao demo funcional dentro da janela do evento.',
      points: ['Do conceito ao demo funcional dentro do evento', 'Build full-stack sob restrição dura de tempo', 'Entrega em equipe, apresentada ao vivo'] }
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
    pt: { t: 'O atacante não espera a janela de manutenção.', d: 'Vulnerabilidade crítica explorada ativamente em equipamento de borda não é item de backlog. É decisão de risco — e quem decide é a liderança.', tags: ['Risco', 'Liderança'] },
    en: { t: "Attackers don't wait for the maintenance window.", d: "An actively exploited critical flaw in an edge device isn't a backlog item. It's a risk decision — and leadership owns it.", tags: ['Risk', 'Leadership'] }
  },
  {
    hue: 330,
    pt: { t: 'O risco cibernético nem sempre vem de fora.', d: 'Crachás emprestados, senhas compartilhadas, acessos não revogados: segurança começa na tecnologia, mas depende de processos, pessoas e cultura.', tags: ['Ameaças internas', 'Acessos'] },
    en: { t: "Cyber risk doesn't always come from outside.", d: 'Borrowed badges, shared passwords, access never revoked: security starts with technology but depends on process, people and culture.', tags: ['Insider threats', 'Access control'] }
  },
  {
    hue: 250,
    pt: { t: '2027: dados viram um novo modelo de risco.', d: 'Pipelines com IA, agentes e serviços conversando entre si ampliam a superfície de ataque. O pipeline mais rápido não será o melhor — será o mais confiável.', tags: ['Engenharia de dados', 'IA'] },
    en: { t: '2027: data becomes a new risk model.', d: "AI-powered pipelines and agents talking to services widen the attack surface. The fastest pipeline won't win — the most trustworthy one will.", tags: ['Data engineering', 'AI'] }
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
  { name: 'RPG-D-D-5e-fichas-Easy',  lang: 'JavaScript', desc: { pt: 'Forja de Heróis — fichas de D&D 5e com telão.', en: 'Forja de Heróis — D&D 5e sheets with a TV screen.' } },
  { name: 'MTG-DeckBuilder',         lang: 'JavaScript', desc: { pt: 'Deck builder de Magic com combos e coleção.', en: 'Magic deck builder with combos and collection.' } },
  { name: 'SpriteSheetCreator_WithAI', lang: 'Python',   desc: { pt: 'Spritesheets com IA rodando 100% local.', en: 'Sprite sheets with 100% local AI.' } },
  { name: 'SITE-IASD',               lang: 'Python',     desc: { pt: 'Gestão de igrejas, open source.', en: 'Open-source church management.' } },
  { name: 'RPG-FATE-FICHAEREGISTRO', lang: 'Python',     desc: { pt: 'FATE Forge — mesa do mestre.', en: 'FATE Forge — game master table.' } }
];

/* ───────────────────────── Interface strings ───────────────────────── */

const I18N = {
  pt: {
    'meta.title': 'Renan Pontes — CEO @ Request.Coffee · Ethical Hacker · DFIR',
    'skip': 'Pular para o conteúdo',
    'nav.about': 'Sobre', 'nav.venture': 'Request.Coffee', 'nav.journey': 'Trajetória', 'nav.projects': 'Projetos',
    'nav.skills': 'Stack', 'nav.education': 'Formação', 'nav.contact': 'Contato', 'nav.cv': 'CV',
    'hero.status': 'CEO & Co-fundador · Request.Coffee',
    'hero.tagline': 'De Hacker Ético a CEO — liderando a nova era de desenvolvimento seguro e treinamentos em cyber security.',
    'hero.roles': ['Ethical Hacker → CEO @ Request.Coffee', 'Forense Digital & Resposta a Incidentes', 'OSINT · Threat Intelligence', 'Desenvolvimento de Software Seguro', 'CTF Labs & Treinamentos em Cyber'],
    'hero.lede': 'Da investigação forense ao desenvolvimento de soluções de defesa: meu trabalho é antecipar ameaças antes que elas virem incidentes.',
    'hero.ctaWork': 'Ver projetos', 'hero.ctaCv': 'Baixar CV', 'hero.ctaTalk': 'Falar comigo',
    'hero.location': 'São Paulo, Brasil',
    'stats.years': 'anos em segurança', 'stats.repos': 'repositórios', 'stats.projects': 'projetos no portfólio', 'stats.rank': 'cyber no Brasil',
    'about.title': 'Sobre mim', 'about.sub': 'whoami',
    'about.p1': 'Da investigação forense ao desenvolvimento de soluções de defesa: minha trajetória é pautada por <strong>antecipar ameaças antes que elas virem incidentes</strong>.',
    'about.p2': 'Comecei liderando investigações de intrusão, recuperação pós-ransomware e resposta a vazamentos de dados. Levei essa bagagem para a engenharia de software, automatizando detecção de ameaças com Python e AWS, e depois para a inteligência investigativa.',
    'about.p3': 'Hoje, como <strong>CEO da Request.Coffee</strong>, uno a mentalidade ofensiva do Ethical Hacking ao rigor da Engenharia de Software em dois pilares: <strong>treinamentos de elite</strong> e <strong>desenvolvimento de software seguro</strong>.',
    'about.p4': 'Fora dos clientes, construo em aberto: IA local, ferramentas de OSINT e apps para comunidades, mesas de RPG e hackathons.',
    'term.hint': 'Terminal interativo — digite <kbd>help</kbd>',
    'venture.title': 'Request.Coffee', 'venture.sub': 'segurança digital sem atalhos',
    'venture.role': 'CEO & Co-fundador',
    'venture.award': 'Top 5 empresas de cibersegurança do Brasil — The Manifest',
    'venture.desc': 'Hub brasileiro de cibersegurança: laboratórios CTF, consultoria, eventos e uma comunidade que conecta o ecossistema no Brasil. Lidero a operação com dois pilares — treinamentos de elite e desenvolvimento de software seguro.',
    'venture.visit': 'Acessar request.coffee', 'venture.co': 'Fundada em sociedade com Marcelo Rabello Barranco.',
    'venture.events': 'Onde estivemos', 'venture.follow': 'Siga a Request',
    'journey.title': 'Trajetória', 'journey.sub': 'forense → engenharia → inteligência → CEO',
    'journey.now': 'atual', 'journey.present': 'o momento',
    'projects.title': 'Projetos', 'projects.sub': 'trabalhos selecionados',
    'projects.lede': 'Projetos de clientes e internos aparecem sem nomes, links ou dados identificáveis. O que é open source linka direto para o código.',
    'filter.all': 'Todos', 'filter.security': 'Segurança & OSINT', 'filter.enterprise': 'Corporativo', 'filter.ai': 'IA & Automação', 'filter.web': 'Web & Open source',
    'card.private': 'Confidencial', 'card.source': 'Código', 'card.featured': 'Destaque', 'card.live': 'No ar', 'card.more': 'Detalhes',
    'modal.close': 'Fechar', 'modal.stack': 'Stack', 'modal.highlights': 'Destaques',
    'modal.confidential': 'Projeto confidencial: o cliente, o código e os dados não são divulgados. A descrição mostra o problema, a stack e o resultado.',
    'skills.title': 'Stack & Competências', 'skills.sub': 'o que eu uso no dia a dia',
    'skills.specialties': 'Especialidades', 'skills.languages': 'Linguagens', 'skills.web': 'Web & Backend', 'skills.infra': 'Dados, infra & IA',
    'skills.tools': 'Ferramentas & domínios', 'skills.soft': 'Competências interpessoais', 'skills.assess': 'Aprovado nas avaliações de competências do LinkedIn',
    'edu.title': 'Formação', 'edu.sub': 'aprendizado contínuo', 'edu.current': 'cursando', 'edu.langs': 'Idiomas',
    'writing.title': 'No LinkedIn eu escrevo sobre', 'writing.sub': 'risco cibernético como decisão de negócio',
    'writing.read': 'Ler no LinkedIn', 'writing.follow': 'Acompanhe no LinkedIn',
    'gh.title': 'Atividade no GitHub', 'gh.sub': 'git log --oneline',
    'gh.repos': 'repositórios públicos', 'gh.followers': 'seguidores', 'gh.since': 'no GitHub desde', 'gh.recent': 'Atualizados recentemente',
    'gh.profile': 'Ver perfil no GitHub', 'gh.snake': 'Snake roxa comendo minhas contribuições',
    'gh.updated': 'atualizado', 'gh.private': 'Além destes, a maior parte do meu código vive em repositórios privados de clientes e da Request.Coffee.',
    'offline.title': 'Fora do terminal', 'offline.sub': 'o que me recarrega',
    'offline.quote': 'Onde há uma vontade forte, não pode haver grandes dificuldades.',
    'offline.note': 'Vários projetos open source nasceram daqui: Forja de Heróis, FATE Forge, MTG Deck Builder e Sábado Games.',
    'contact.title': 'Contato', 'contact.sub': 'vamos conversar',
    'contact.lede': 'Pentest, treinamentos, CTF para eventos, software seguro ou só trocar uma ideia sobre segurança — o caminho mais rápido é o e-mail.',
    'form.name': 'Seu nome', 'form.topic': 'Assunto', 'form.msg': 'Mensagem', 'form.send': 'Abrir no meu e-mail',
    'form.topics': ['Consultoria / Pentest', 'Treinamentos & CTF Labs', 'Palestra ou evento', 'Desenvolvimento de software seguro', 'Oportunidade / parceria', 'Outro assunto'],
    'form.note': 'Nada é enviado por este site: o botão só abre o seu app de e-mail com a mensagem pronta.',
    'form.placeholder': 'Conte um pouco sobre o que você precisa…',
    'contact.copy': 'Copiar e-mail', 'contact.copied': 'E-mail copiado!',
    'foot.thanks': 'Obrigado pela visita!', 'foot.built': 'Feito do zero — sem framework, sem rastreamento.', 'foot.top': 'Voltar ao topo',
    'cv.web': 'versão web',
    'hero.asciiHint': 'passe o mouse pra decodificar', 'hero.asciiHintTouch': 'toque pra decodificar',
    'hero.k.base': 'base', 'hero.k.time': 'hora local', 'hero.k.status': 'status', 'hero.k.now': 'agora',
    'hero.v.status': 'aberto a projetos',
    'term.focus': 'foca aqui',
    'projects.open': 'abrir', 'projects.empty': 'nada aqui ainda.',
    'skills.play': 'arrasta, joga, bagunça —', 'skills.shake': 'sacudir',
    'contact.big': 'Bora<br>conversar?'
  },
  en: {
    'meta.title': 'Renan Pontes — CEO @ Request.Coffee · Ethical Hacker · DFIR',
    'skip': 'Skip to content',
    'nav.about': 'About', 'nav.venture': 'Request.Coffee', 'nav.journey': 'Journey', 'nav.projects': 'Projects',
    'nav.skills': 'Stack', 'nav.education': 'Education', 'nav.contact': 'Contact', 'nav.cv': 'CV',
    'hero.status': 'CEO & Co-founder · Request.Coffee',
    'hero.tagline': 'From Ethical Hacker to CEO — leading a new era of secure development and cybersecurity training.',
    'hero.roles': ['Ethical Hacker → CEO @ Request.Coffee', 'Digital Forensics & Incident Response', 'OSINT · Threat Intelligence', 'Secure Software Development', 'CTF Labs & Cyber Training'],
    'hero.lede': 'From forensic investigations to building defensive solutions: my work is about anticipating threats before they become incidents.',
    'hero.ctaWork': 'View projects', 'hero.ctaCv': 'Download CV', 'hero.ctaTalk': 'Get in touch',
    'hero.location': 'São Paulo, Brazil',
    'stats.years': 'years in security', 'stats.repos': 'repositories', 'stats.projects': 'portfolio projects', 'stats.rank': 'cyber in Brazil',
    'about.title': 'About me', 'about.sub': 'whoami',
    'about.p1': 'From forensic investigations to building defensive solutions: my work is about <strong>anticipating threats before they become incidents</strong>.',
    'about.p2': 'I started out leading intrusion investigations, ransomware recovery and data-breach response. I took that into software engineering, automating threat detection with Python and AWS, and then into investigative intelligence.',
    'about.p3': 'Today, as <strong>CEO of Request.Coffee</strong>, I combine the offensive mindset of Ethical Hacking with the rigour of Software Engineering on two pillars: <strong>elite training</strong> and <strong>secure software development</strong>.',
    'about.p4': 'Outside client work I build in the open: local AI, OSINT tooling and apps for communities, tabletop RPG tables and hackathons.',
    'term.hint': 'Interactive terminal — type <kbd>help</kbd>',
    'venture.title': 'Request.Coffee', 'venture.sub': 'digital security, no shortcuts',
    'venture.role': 'CEO & Co-founder',
    'venture.award': 'Top 5 cybersecurity companies in Brazil — The Manifest',
    'venture.desc': "A Brazilian cybersecurity hub: CTF labs, consulting, events and a community that connects the country's security ecosystem. I lead the operation on two pillars — elite training and secure software development.",
    'venture.visit': 'Visit request.coffee', 'venture.co': 'Co-founded with Marcelo Rabello Barranco.',
    'venture.events': "Where we've been", 'venture.follow': 'Follow Request',
    'journey.title': 'Journey', 'journey.sub': 'forensics → engineering → intelligence → CEO',
    'journey.now': 'current', 'journey.present': 'present',
    'projects.title': 'Projects', 'projects.sub': 'selected work',
    'projects.lede': 'Client and internal projects are shown without names, links or identifying data. Open-source work links straight to the code.',
    'filter.all': 'All', 'filter.security': 'Security & OSINT', 'filter.enterprise': 'Enterprise', 'filter.ai': 'AI & Automation', 'filter.web': 'Web & Open source',
    'card.private': 'Confidential', 'card.source': 'Source', 'card.featured': 'Featured', 'card.live': 'Live', 'card.more': 'Details',
    'modal.close': 'Close', 'modal.stack': 'Stack', 'modal.highlights': 'Highlights',
    'modal.confidential': 'Confidential project: the client, the code and the data stay private. The description shows the problem, the stack and the outcome.',
    'skills.title': 'Stack & Skills', 'skills.sub': 'what I use every day',
    'skills.specialties': 'Specialties', 'skills.languages': 'Languages', 'skills.web': 'Web & Backend', 'skills.infra': 'Data, infra & AI',
    'skills.tools': 'Tools & domains', 'skills.soft': 'Soft skills', 'skills.assess': 'Passed LinkedIn skill assessments',
    'edu.title': 'Education', 'edu.sub': 'always learning', 'edu.current': 'in progress', 'edu.langs': 'Languages',
    'writing.title': 'On LinkedIn I write about', 'writing.sub': 'cyber risk as a business decision',
    'writing.read': 'Read on LinkedIn', 'writing.follow': 'Follow on LinkedIn',
    'gh.title': 'GitHub activity', 'gh.sub': 'git log --oneline',
    'gh.repos': 'public repositories', 'gh.followers': 'followers', 'gh.since': 'on GitHub since', 'gh.recent': 'Recently updated',
    'gh.profile': 'View GitHub profile', 'gh.snake': 'Purple snake eating my contributions',
    'gh.updated': 'updated', 'gh.private': 'Beyond these, most of my code lives in private repositories for clients and Request.Coffee.',
    'offline.title': 'Away from the terminal', 'offline.sub': 'what recharges me',
    'offline.quote': 'Where there is a strong will, there cannot be great difficulties.',
    'offline.note': 'Several open-source projects were born here: Forja de Heróis, FATE Forge, MTG Deck Builder and Sábado Games.',
    'contact.title': 'Contact', 'contact.sub': "let's talk",
    'contact.lede': 'Pentesting, training, CTFs for events, secure software or just a chat about security — email is the fastest way to reach me.',
    'form.name': 'Your name', 'form.topic': 'Topic', 'form.msg': 'Message', 'form.send': 'Open in my email app',
    'form.topics': ['Consulting / Pentest', 'Training & CTF Labs', 'Talk or event', 'Secure software development', 'Opportunity / partnership', 'Something else'],
    'form.note': 'Nothing is sent by this site: the button only opens your email app with the message ready.',
    'form.placeholder': 'Tell me a bit about what you need…',
    'contact.copy': 'Copy email', 'contact.copied': 'Email copied!',
    'foot.thanks': 'Thanks for stopping by!', 'foot.built': 'Built from scratch — no framework, no tracking.', 'foot.top': 'Back to top',
    'cv.web': 'web version',
    'hero.asciiHint': 'hover to decode', 'hero.asciiHintTouch': 'tap to decode',
    'hero.k.base': 'based in', 'hero.k.time': 'local time', 'hero.k.status': 'status', 'hero.k.now': 'now',
    'hero.v.status': 'open to projects',
    'term.focus': 'to focus',
    'projects.open': 'open', 'projects.empty': 'nothing here yet.',
    'skills.play': 'drag it, throw it, mess it up —', 'skills.shake': 'shake',
    'contact.big': "Let's<br>talk."
  }
};

/* Lines printed by the About terminal before it becomes interactive. */
const TERMINAL_INTRO = {
  pt: [
    ['cmd', 'whoami'],
    ['out', 'Renan Pontes — CEO & Co-fundador @ Request.Coffee'],
    ['cmd', 'cat perfil.yaml'],
    ['kv', 'base', 'São Paulo, Brasil'],
    ['kv', 'trajetória', 'Forense Digital → Eng. de Software → Inteligência → CEO'],
    ['kv', 'foco', '[Ethical Hacking, DFIR, OSINT, Secure Software, IA]'],
    ['kv', 'estudando', '[Eng. de Software @ FIAP, Ciência da Computação @ Cruzeiro do Sul]'],
    ['kv', 'idiomas', '[Português, English]'],
    ['kv', 'status', 'aberto a projetos, palestras e parcerias ☕']
  ],
  en: [
    ['cmd', 'whoami'],
    ['out', 'Renan Pontes — CEO & Co-founder @ Request.Coffee'],
    ['cmd', 'cat profile.yaml'],
    ['kv', 'base', 'São Paulo, Brazil'],
    ['kv', 'journey', 'Digital Forensics → Software Eng. → Intelligence → CEO'],
    ['kv', 'focus', '[Ethical Hacking, DFIR, OSINT, Secure Software, AI]'],
    ['kv', 'studying', '[Software Eng. @ FIAP, Computer Science @ Cruzeiro do Sul]'],
    ['kv', 'languages', '[Portuguese, English]'],
    ['kv', 'status', 'open to projects, talks and partnerships ☕']
  ]
};
