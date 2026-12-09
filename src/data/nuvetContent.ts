export const LINKS = {
  createAccount: 'https://app.nuvet.com.br/criar-conta',
  platform: 'https://app.nuvet.com.br/',
  portal: 'https://app.nuvet.com.br/portal',
  whatsappPresentation:
    'https://wa.me/5519999573353?text=Ol%C3%A1%21%20Quero%20agendar%20uma%20apresenta%C3%A7%C3%A3o%20da%20NUVET.',
  whatsappSupport:
    'https://wa.me/5519999573353?text=Ol%C3%A1%21%20Preciso%20de%20atendimento%20sobre%20a%20NUVET.',
  whatsappDirect: 'https://wa.me/5519999573353',
  instagram: 'https://www.instagram.com/nuvetgestao/',
} as const;

export interface WorkspaceFeature {
  id: 'agenda' | 'internacao' | 'volantes' | 'audio-ia';
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  ctaLabel: string;
  destaquesHash: string;
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  chromeLabel: string;
}

export const WORKSPACE_FEATURES: WorkspaceFeature[] = [
  {
    id: 'agenda',
    number: '01',
    title: 'Organize o dia pela Agenda',
    shortTitle: 'Agenda e escala',
    description:
      'Vincule o horário a um paciente, selecione o profissional e o tipo de atendimento e confira a disponibilidade da escala.',
    ctaLabel: 'Conhecer a Agenda',
    destaquesHash: '/destaques#agenda',
    desktopSrc: '/assets/screenshots/2026-11-14/agenda-week-desktop-1440.webp',
    mobileSrc: '/assets/screenshots/2026-11-14/agenda-week-mobile-585.webp',
    alt: 'Agenda NUVET com os horários da semana',
    chromeLabel: 'Agenda · NUVET',
  },
  {
    id: 'internacao',
    number: '02',
    title: 'Acompanhe pacientes internados',
    shortTitle: 'Internação e boxes',
    description:
      'Consulte pacientes, boxes, risco, prescrições e administrações em um só lugar, da admissão à alta.',
    ctaLabel: 'Conhecer a Internação',
    destaquesHash: '/destaques#internacao',
    desktopSrc: '/assets/screenshots/2026-11-14/internacao-desktop-1440.webp',
    mobileSrc: '/assets/screenshots/2026-11-14/internacao-mobile-585.webp',
    alt: 'Painel de Internação da NUVET com pacientes e boxes',
    chromeLabel: 'Internação · NUVET',
  },
  {
    id: 'volantes',
    number: '03',
    title: 'Atenda onde o paciente estiver',
    shortTitle: 'Veterinários volantes',
    description:
      'Em visitas domiciliares ou em espaços parceiros, escolha o local de atendimento e acesse a ficha do paciente pelo navegador.',
    ctaLabel: 'Recursos para Volantes',
    destaquesHash: '/destaques#volantes',
    desktopSrc: '/assets/screenshots/2026-11-14/volantes-desktop-1440.webp',
    mobileSrc: '/assets/screenshots/2026-11-14/volantes-mobile-585.webp',
    alt: 'Tela Novo atendimento com a escolha do local da consulta de um paciente fictício',
    chromeLabel: 'Atendimento Volante · NUVET',
  },
  {
    id: 'audio-ia',
    number: '04',
    title: 'Do áudio à sugestão SOAP',
    shortTitle: 'Áudio e SOAP com IA',
    description:
      'Com a autorização do tutor, grave ou envie o áudio. Revise e ajuste a sugestão de SOAP antes de aplicá-la ao prontuário.',
    ctaLabel: 'Fluxo de áudio e SOAP',
    destaquesHash: '/destaques#audio-ia',
    desktopSrc: '/assets/screenshots/2026-11-14/soap-desktop-1440.webp',
    mobileSrc: '/assets/screenshots/2026-11-14/soap-mobile-585.webp',
    alt: 'Tela do atendimento com o Gravador Clínico IA e formulário SOAP',
    chromeLabel: 'Gravador Clínico IA · NUVET',
  },
];

export const RELATED_HIGHLIGHTS = [
  {
    tag: '02 / GESTÃO',
    title: 'A rotina no mesmo contexto',
    description:
      'Agenda, prontuário, estoque e financeiro conectados para acompanhar o trabalho da equipe.',
    linkText: 'Explorar a plataforma',
    to: '/destaques#plataforma',
  },
  {
    tag: '03 / CONEXÃO',
    title: 'Mais proximidade com o tutor',
    description:
      'Compartilhe documentos e orientações pelo portal, com as informações liberadas pela clínica.',
    linkText: 'Conhecer o Portal do tutor',
    to: '/destaques#portal',
  },
  {
    tag: '04 / EXPERIÊNCIA',
    title: 'Orientação para a equipe',
    description:
      'Agentes pet ajudam a encontrar funções e seguir etapas de uso na configuração e na rotina.',
    linkText: 'Conhecer os agentes pet',
    to: '/destaques#agentes',
  },
] as const;

export interface AudienceProfile {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  planLinks: { label: string; targetPlanId: string }[];
}

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    id: 'veterinarios-volantes',
    eyebrow: 'MOBILIDADE NO ATENDIMENTO',
    title: 'Veterinários Volantes',
    description:
      'Prontuário veterinário, agenda e gravador com IA para levar o histórico do paciente aos atendimentos em domicílio e nas visitas.',
    planLinks: [
      { label: 'Volante Single', targetPlanId: 'plano-volante-single' },
      { label: 'Volante Team', targetPlanId: 'plano-volante-team' },
    ],
  },
  {
    id: 'clinicas-veterinarias',
    eyebrow: 'ROTINA DA EQUIPE CONECTADA',
    title: 'Clínicas Veterinárias',
    description:
      'Um sistema para clínica veterinária que reúne recepção, atendimento, estoque e financeiro com acessos por perfil.',
    planLinks: [{ label: 'Conhecer o plano para clínicas', targetPlanId: 'plano-clinica' }],
  },
  {
    id: 'hospitais-veterinarios',
    eyebrow: 'CONTINUIDADE NO CUIDADO',
    title: 'Hospitais Veterinários',
    description:
      'Sistema para hospital veterinário com internação, evoluções, prescrições e gestão integrada para acompanhar o cuidado em equipe.',
    planLinks: [{ label: 'Conhecer o plano para hospitais', targetPlanId: 'plano-hospital' }],
  },
];

export interface PricingPlan {
  id: string;
  audience: string;
  name: string;
  category: 'Single' | 'Team' | 'Premium' | 'Black';
  usersLimit: string;
  storageLimit: string;
  installmentWhole: string;
  installmentCents: string;
  annualTotal: string;
  pixValue: string;
  ctaLabel: string;
  featured?: boolean;
  includesInpatient: boolean;
  features: { key: string; label: string; available: boolean }[];
}

const SHARED_PLAN_RESOURCES = (includesInpatient: boolean) => [
  { key: 'ai', label: 'Prontuário com áudio e IA', available: true },
  {
    key: 'inpatient',
    label: includesInpatient ? 'Com módulo Internação' : 'Sem módulo Internação',
    available: includesInpatient,
  },
  { key: 'agenda', label: 'Agenda e relacionamento com os clientes', available: true },
  { key: 'financeiro', label: 'Painel gerencial e financeiro', available: true },
  { key: 'procedimentos', label: 'Análise de procedimentos e cirurgias', available: true },
  { key: 'comissoes', label: 'Controle de comissões', available: true },
  { key: 'vacinas', label: 'Controle de vacinas', available: true },
  { key: 'estoque', label: 'Gestão de estoque', available: true },
  { key: 'permissoes', label: 'Permissão por usuário', available: true },
  { key: 'receitas', label: 'Receitas e prescrições', available: true },
  { key: 'exames', label: 'Resultados de exames', available: true },
  { key: 'app', label: 'Acesso por aplicativo', available: true },
  { key: 'tutor', label: 'Área do tutor', available: true },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plano-volante-single',
    audience: 'Atuação volante e domiciliar',
    name: 'Volante',
    category: 'Single',
    usersLimit: 'Até 3 usuários',
    storageLimit: '25 GB de armazenamento',
    installmentWhole: '47',
    installmentCents: ',00',
    annualTotal: 'R$ 564,00 por ano',
    pixValue: 'R$ 547,08',
    ctaLabel: 'Contratar Volante Single',
    includesInpatient: false,
    features: SHARED_PLAN_RESOURCES(false),
  },
  {
    id: 'plano-volante-team',
    audience: 'Atuação volante em equipe',
    name: 'Volante',
    category: 'Team',
    usersLimit: 'Até 10 usuários',
    storageLimit: '50 GB de armazenamento',
    installmentWhole: '97',
    installmentCents: ',00',
    annualTotal: 'R$ 1.164,00 por ano',
    pixValue: 'R$ 1.129,08',
    ctaLabel: 'Contratar Volante Team',
    includesInpatient: false,
    features: SHARED_PLAN_RESOURCES(false),
  },
  {
    id: 'plano-clinica',
    audience: 'Clínicas e consultórios',
    name: 'Clínicas e hospitais',
    category: 'Premium',
    usersLimit: 'Até 30 usuários',
    storageLimit: '100 GB de armazenamento',
    installmentWhole: '297',
    installmentCents: ',00',
    annualTotal: 'R$ 3.564,00 por ano',
    pixValue: 'R$ 3.457,08',
    ctaLabel: 'Contratar Premium',
    includesInpatient: true,
    features: SHARED_PLAN_RESOURCES(true),
  },
  {
    id: 'plano-hospital',
    audience: 'Hospitais veterinários',
    name: 'Clínicas e hospitais',
    category: 'Black',
    usersLimit: 'Usuários ilimitados',
    storageLimit: '250 GB de armazenamento',
    installmentWhole: '397',
    installmentCents: ',00',
    annualTotal: 'R$ 4.764,00 por ano',
    pixValue: 'R$ 4.621,08',
    ctaLabel: 'Contratar Black',
    featured: true,
    includesInpatient: true,
    features: SHARED_PLAN_RESOURCES(true),
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  link?: { label: string; to: string };
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Qual plano é o mais indicado para a minha rotina?',
    answer:
      'Para atuação volante ou domiciliar, escolha Volante Single (até 3 usuários e 25 GB) ou Volante Team (até 10 usuários e 50 GB), ambos sem Internação. Para operações com internação, o plano Clínicas e hospitais Premium oferece até 30 usuários e 100 GB; o plano Clínicas e hospitais Black oferece usuários ilimitados e 250 GB. Todos são de contratação anual.',
    link: { label: 'Compare os valores e condições dos quatro planos.', to: '/#planos' },
  },
  {
    question: 'Como funciona a contratação e o cancelamento?',
    answer:
      'A contratação é anual. O pagamento no cartão pode ser dividido em até 12 parcelas; isso não representa uma assinatura mensal. Para esclarecer as condições de cancelamento e eventual reembolso, consulte o contrato e fale com nossa equipe.',
  },
  {
    question: 'Posso testar a NUVET antes de contratar?',
    answer:
      'Sim. Você pode experimentar a NUVET por 14 dias gratuitos. Crie sua conta para começar ou fale com nossa equipe pelo WhatsApp para agendar uma apresentação.',
  },
  {
    question: 'Como posso pagar o plano?',
    answer:
      'Você pode pagar o valor anual no cartão em até 12 parcelas ou por Pix à vista com 3% de desconto. Os cards mostram a parcela de referência, o total anual e o valor do Pix para cada plano.',
  },
  {
    question: 'As condições mudam para quem já é cliente?',
    answer:
      'Contratos existentes mantêm as condições contratadas até a renovação. Os valores desta página são para novas contratações.',
  },
  {
    question: 'Como a Agenda considera o profissional e o paciente?',
    answer:
      'Você pode vincular o horário à ficha do paciente, escolher profissional, motivo ou serviço e conferir a disponibilidade da escala cadastrada. Alterne entre dia, semana e mês.',
    link: { label: 'Veja as visualizações da Agenda.', to: '/destaques#agenda' },
  },
  {
    question: 'Quais planos incluem o módulo de Internação?',
    answer:
      'O módulo está incluído nos planos Clínicas e hospitais Premium e Clínicas e hospitais Black, sem cobrança separada pelo módulo. Volante Single e Volante Team não incluem Internação.',
    link: { label: 'Conheça o módulo.', to: '/destaques#internacao' },
  },
  {
    question: 'Como funciona o atendimento veterinário volante?',
    answer:
      'Antes de iniciar o atendimento, escolha onde ele será realizado. O sistema pode sugerir o local cadastrado para o animal ou o padrão do tutor. Você pode abrir a ficha e usar o prontuário pelo navegador.',
    link: { label: 'Veja exemplos de atendimento volante.', to: '/destaques#volantes' },
  },
  {
    question: 'A IA finaliza o prontuário sozinha?',
    answer:
      'Não. Ela transcreve e organiza uma sugestão estruturada. O médico-veterinário revisa, edita e aplica o conteúdo ao atendimento. Salvar ou finalizar o prontuário é uma ação posterior e exclusiva do profissional.',
  },
  {
    question: 'Preciso gravar a consulta inteira?',
    answer:
      'Você pode gravar a consulta ou ditar os achados para organizar o registro. Antes, confirme a autorização do tutor no sistema. Também é possível enviar um arquivo de áudio de até 50 MB.',
  },
  {
    question: 'O tutor vê tudo o que está no prontuário?',
    answer:
      'O portal apresenta os animais vinculados ao tutor e as informações liberadas pela clínica. Os documentos e orientações precisam ser expressamente disponibilizados pela equipe para aparecerem nessa área.',
  },
  {
    question: 'Como começo a configurar minha clínica?',
    answer:
      'No primeiro acesso do administrador, o assistente guia a escolha do agente pet, o cadastro da clínica e a configuração básica. O avatar pode ser alterado depois nas configurações do sistema.',
  },
  {
    question: 'O agente pet também faz orientações clínicas?',
    answer:
      'O agente pet ajuda no uso do NUVET: encontrar telas, entender funções e seguir etapas. A assistência ao prontuário acontece no fluxo específico de áudio e IA, com revisão veterinária.',
  },
  {
    question: 'Posso acessar pelo celular?',
    answer:
      'Sim. O acesso é pelo navegador, no celular, tablet ou computador. O painel da clínica, o Portal do tutor e o Gravador Clínico têm interfaces adaptadas ao celular. Para rotinas com tabelas e prontuários extensos, o computador oferece maior espaço de trabalho.',
  },
  {
    question: 'Minha equipe pode ter acessos diferentes?',
    answer:
      'Sim. Os perfis e permissões controlam as funcionalidades disponíveis para cada membro, conforme a clínica ou unidade selecionada.',
  },
];

export const AGENDA_VIEWS = [
  {
    id: 'day',
    label: 'Dia',
    summary: 'Confira horários e compromissos de um dia.',
    desktopSrc: '/assets/screenshots/2026-11-14/agenda-day-desktop-1440.webp',
    mobileSrc: '/assets/screenshots/2026-11-14/agenda-day-mobile-585.webp',
    alt: 'Calendário da Agenda NUVET em visualização diária',
  },
  {
    id: 'week',
    label: 'Semana',
    summary: 'Compare os compromissos entre os dias.',
    desktopSrc: '/assets/screenshots/2026-11-14/agenda-week-desktop-1440.webp',
    mobileSrc: '/assets/screenshots/2026-11-14/agenda-week-mobile-585.webp',
    alt: 'Calendário da Agenda NUVET em visualização semanal',
  },
  {
    id: 'month',
    label: 'Mês',
    summary: 'Veja a distribuição dos compromissos no período.',
    desktopSrc: '/assets/screenshots/2026-11-14/agenda-month-desktop-1440.webp',
    mobileSrc: '/assets/screenshots/2026-11-14/agenda-month-mobile-585.webp',
    alt: 'Calendário da Agenda NUVET em visualização mensal',
  },
] as const;

export const PLATFORM_TABS = [
  {
    id: 'agenda',
    number: '01',
    label: 'Agenda',
    eyebrow: 'O dia começa aqui',
    title: 'Uma agenda que acompanha o atendimento.',
    description:
      'Organize horários e profissionais, acompanhe o check-in e dê continuidade à consulta.',
    bullets: [
      'Visões por dia, semana e mês',
      'Filtros por profissional e serviço',
      'Recepção e atendimento conectados',
    ],
    chrome: 'Agenda · NUVET',
    desktopSrc: '/assets/screenshots/2026-11-14/agenda-day-desktop-1440.webp',
    mobileSrc: '/assets/screenshots/2026-11-14/agenda-day-mobile-585.webp',
    alt: 'Agenda da NUVET em visão diária, com horários e compromissos',
  },
  {
    id: 'prontuario',
    number: '02',
    label: 'Prontuário',
    eyebrow: 'Continuidade do cuidado',
    title: 'O histórico acompanha cada paciente.',
    description: 'Encontre registros e documentos no contexto de cada animal e atendimento.',
    bullets: [
      'Histórico clínico e evolução',
      'Vacinas, exames e documentos',
      'Fotos e vídeos vinculados ao paciente',
    ],
    chrome: 'Prontuário · NUVET',
    desktopSrc: '/assets/screenshots/galeria-atual/prontuario-desktop-1440.webp',
    mobileSrc: '/assets/screenshots/galeria-atual/prontuario-mobile-585.webp',
    alt: 'Histórico clínico no prontuário do paciente demonstrativo',
  },
  {
    id: 'estoque',
    number: '03',
    label: 'Estoque',
    eyebrow: 'Visibilidade dos insumos',
    title: 'Saiba o que entra, sai e precisa de atenção.',
    description:
      'Acompanhe os insumos da clínica para apoiar as decisões de compra e reposição.',
    bullets: [
      'Saldos e movimentações',
      'Lotes e prazos de validade',
      'Fornecedores e pedidos de compra',
    ],
    chrome: 'Estoque · NUVET',
    desktopSrc: '/assets/screenshots/galeria-atual/estoque-desktop-1440.webp',
    mobileSrc: '/assets/screenshots/galeria-atual/estoque-mobile-585.webp',
    alt: 'Estoque e compras da NUVET, com indicadores, saldos e lotes',
  },
  {
    id: 'financeiro',
    number: '04',
    label: 'Financeiro',
    eyebrow: 'Clareza para administrar',
    title: 'Acompanhe os movimentos da sua clínica.',
    description:
      'Reúna a operação financeira e consulte o que precisa da atenção da equipe.',
    bullets: ['Vendas e recebimentos', 'Caixa e contas', 'Relatórios e comissões'],
    chrome: 'Financeiro · NUVET',
    desktopSrc: '/assets/screenshots/galeria-atual/financeiro-desktop-1440.webp',
    mobileSrc: '/assets/screenshots/galeria-atual/financeiro-mobile-585.webp',
    alt: 'Caixa e contas da NUVET, com indicadores e contas a pagar de demonstração',
  },
] as const;

export const PET_AGENTS = [
  { id: 'cachorro', label: 'Cachorro', src: '/assets/pets/cachorro.png' },
  { id: 'gata', label: 'Gata', src: '/assets/pets/gata.png' },
  { id: 'calopisita', label: 'Calopsita', src: '/assets/pets/calopisita.png' },
] as const;

export const PLAN_SUMMARY_CATALOG = [
  {
    name: 'Volante Single',
    details: 'Até 3 usuários · 25 GB de armazenamento · sem Internação',
    price: '12× de R$ 47,00 (R$ 564,00/ano · Pix à vista: R$ 547,08 com 3% de desconto)',
  },
  {
    name: 'Volante Team',
    details: 'Até 10 usuários · 50 GB de armazenamento · sem Internação',
    price: '12× de R$ 97,00 (R$ 1.164,00/ano · Pix à vista: R$ 1.129,08 com 3% de desconto)',
  },
  {
    name: 'Clínicas e hospitais Premium',
    details: 'Até 30 usuários · 100 GB de armazenamento · com Internação',
    price: '12× de R$ 297,00 (R$ 3.564,00/ano · Pix à vista: R$ 3.457,08 com 3% de desconto)',
  },
  {
    name: 'Clínicas e hospitais Black',
    details: 'Usuários ilimitados · 250 GB de armazenamento · com Internação',
    price: '12× de R$ 397,00 (R$ 4.764,00/ano · Pix à vista: R$ 4.621,08 com 3% de desconto)',
  },
];

export interface AttendanceTopic {
  id: string;
  terms: string[];
  detail?: string;
  answer: string;
  contact?: boolean;
  plansList?: typeof PLAN_SUMMARY_CATALOG;
}

export const ATTENDANCE_TOPICS: AttendanceTopic[] = [
  {
    id: 'internacao',
    terms: ['internacao', 'internad', 'internar', 'leito', 'box', 'boxes', 'inpatient'],
    detail: 'internacao',
    answer:
      'O módulo de Internação está incluído nos planos Clínicas e hospitais Premium (100 GB) e Black (250 GB), sem cobrança separada pelo módulo.\n\nOs planos Volante não incluem esse módulo. A ficha da internação reúne box, risco, prescrições, mapa de administrações, parâmetros e histórico até a alta ou outro desfecho.',
  },
  {
    id: 'volantes',
    terms: [
      'volante',
      'domiciliar',
      'domicilio',
      'visita',
      'espaco parceiro',
      'fora da clinica',
      'local de atendimento',
    ],
    detail: 'volantes',
    answer:
      'Quem atende fora da clínica pode abrir a ficha do paciente pelo navegador, escolher o local da consulta e usar o prontuário. O sistema pode sugerir o local cadastrado do animal ou o padrão do tutor.\n\nVolante Single inclui até 3 usuários e 25 GB de armazenamento; Volante Team, até 10 usuários e 50 GB de armazenamento. Os dois ficam sem o módulo de Internação.',
  },
  {
    id: 'agenda',
    terms: ['agenda', 'agendamento', 'escala', 'horario', 'calendario', 'disponibilidade', 'reagend'],
    detail: 'agenda',
    answer:
      'A Agenda oferece visualizações por dia, semana, mês e lista.\n\nVocê pode vincular o paciente, escolher profissional, motivo ou serviço e conferir a disponibilidade quando a escala da unidade estiver configurada. Conflitos de escala são sinalizados.',
  },
  {
    id: 'teste',
    terms: ['teste', 'testar', 'experimentar', 'gratis', 'gratuito', 'gratuitos', 'gratuita', '14 dias'],
    answer:
      'Você pode experimentar a NUVET por 14 dias gratuitos. Crie sua conta em app.nuvet.com.br/criar-conta para começar.\n\nSe quiser conversar antes, agende uma apresentação com nossa equipe pelo WhatsApp.',
    contact: true,
  },
  {
    id: 'apresentacao',
    terms: ['apresentacao', 'demonstracao', 'demo', 'conhecer melhor'],
    answer:
      'Vamos mostrar como a NUVET pode organizar sua rotina. Agende uma apresentação com nossa equipe pelo WhatsApp.',
    contact: true,
  },
  {
    id: 'cancelamento',
    terms: ['cancel', 'fidelidade', 'carencia', 'rescisao'],
    answer:
      'A contratação dos planos é anual. O parcelamento no cartão não representa uma assinatura mensal.\n\nPara esclarecer condições de cancelamento e eventual reembolso, consulte o contrato e fale com nossa equipe.',
    contact: true,
  },
  {
    id: 'pagamento',
    terms: ['pagamento', 'pagar', 'pix', 'cartao', 'parcela', 'anual', 'desconto'],
    answer:
      'Todos os planos são de contratação anual. No cartão, você pode pagar em até 12 parcelas. No Pix, o valor anual é pago à vista com 3% de desconto.\n\nConsulte a tabela de planos para conferir os valores e franquias de armazenamento de cada plano.',
  },
  {
    id: 'renovacao',
    terms: ['renova', 'cliente atual', 'ja sou cliente', 'contrato existente'],
    answer:
      'Contratos existentes mantêm as condições contratadas até a renovação. As condições apresentadas na página são para novas contratações.',
    contact: true,
  },
  {
    id: 'planos',
    terms: [
      'plano',
      'preco',
      'valor',
      'custo',
      'quanto',
      'mensalidade',
      'usuario',
      'premium',
      'black',
      'single',
      'team',
      'armazenamento',
      'espaco',
      'franquia',
      'quota',
      'gb',
      'gigabyte',
    ],
    plansList: PLAN_SUMMARY_CATALOG,
    answer:
      'Confira os quatro planos anuais da NUVET (cartão em até 12 parcelas ou Pix anual à vista com 3% de desconto):',
  },
  {
    id: 'ia',
    detail: 'audio-ia',
    terms: ['inteligencia', 'ia', 'soap', 'audio', 'grava', 'transcre', 'voz'],
    answer:
      'Com a autorização do tutor, grave pelo microfone ou envie um arquivo de áudio de até 50 MB.\n\nApós o processamento, revise a transcrição e a sugestão SOAP (Subjetivo, Objetivo, Avaliação e Plano). É o veterinário quem ajusta e aplica o conteúdo, salva ou finaliza o prontuário.',
  },
  {
    id: 'celular',
    terms: ['celular', 'mobile', 'tablet', 'computador', 'instal', 'navegador'],
    answer:
      'Você acessa a NUVET pelo navegador no computador, tablet ou celular.\n\nAs interfaces se adaptam ao dispositivo; o computador oferece mais espaço para tabelas e prontuários extensos.',
  },
  {
    id: 'portal',
    terms: ['portal', 'tutor', 'documento'],
    answer:
      'O Portal do tutor reúne os animais vinculados e as informações liberadas pela clínica. A equipe escolhe quais documentos e orientações disponibilizar.',
  },
  {
    id: 'financeiro',
    terms: ['financeiro', 'estoque', 'venda', 'indicador'],
    answer:
      'A NUVET reúne gestão financeira, estoque e indicadores para acompanhar sua operação.\n\nNossa equipe pode apresentar os recursos adequados ao seu perfil e plano.',
  },
  {
    id: 'prontuario',
    terms: ['prontuario', 'historico', 'receita', 'laudo'],
    answer:
      'O prontuário digital organiza o histórico do paciente, anamnese, registros e documentos para dar continuidade ao cuidado. Receituários e laudos podem ser exportados em PDF.',
  },
  {
    id: 'suporte',
    terms: ['suporte', 'atendimento', 'contato', 'whatsapp', 'problema', 'erro', 'humano', 'pessoa'],
    answer:
      'Nossa equipe atende pelo WhatsApp +55 19 99957-3353. Conte o que você precisa para receber atendimento humano sobre a NUVET.',
    contact: true,
  },
  {
    id: 'cadastro',
    terms: ['contrat', 'cadastro', 'criar conta', 'comecar'],
    answer:
      'Você pode criar sua conta em app.nuvet.com.br/criar-conta.\n\nSe quiser ajuda para escolher o plano e começar, fale com nossa equipe pelo WhatsApp.',
    contact: true,
  },
  {
    id: 'recursos',
    terms: ['recurso', 'funcao', 'funciona', 'ajuda', 'sistema', 'nuvet', 'gestao'],
    answer:
      'A NUVET reúne agenda, prontuário veterinário com apoio de IA, financeiro e comunicação com tutores. Assim você reduz informações espalhadas e acompanha a rotina em um só lugar.',
  },
  {
    id: 'saudacao',
    terms: ['oi', 'ola', 'bom dia', 'boa tarde', 'boa noite'],
    answer:
      'Olá! Este pré-atendimento responde dúvidas definidas sobre planos, armazenamento, recursos e acesso à NUVET.\n\nEscolha um assunto sugerido acima ou fale com nossa equipe pelo WhatsApp.',
  },
];
