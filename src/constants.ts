import {
  Users,
  Globe,
  TrendingUp,
  Camera,
  Bot,
  GitBranch,
  GraduationCap,
  Database,
} from 'lucide-react';

export const BRAND = {
  name: 'Agência PVS',
  tagline: 'Marketing, Tecnologia & Estrutura Comercial',
  whatsappUrl:
    'https://wa.me/5511915589705?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Ag%C3%AAncia%20PVS%20e%20quero%20agendar%20minha%20reuni%C3%A3o%20para%20ganhar%20o%20diagn%C3%B3stico.',
  phoneDisplay: '(11) 91558-9705',
  instagramUrl: 'https://www.instagram.com/agenciapvsmarketing/',
  instagramHandle: '@agenciapvsmarketing',
  email: 'socialmediapvs.digital@gmail.com',
  location: 'Atibaia - São Paulo',
};

export const METRICS = [
  { id: 'active', value: 25, prefix: '+', suffix: '', label: 'Clientes ativos na região', highlight: true },
  { id: 'views', value: 10, prefix: '+', suffix: 'M', label: 'Visualizações geradas', highlight: false },
  { id: 'clients', value: 36, prefix: '+', suffix: '', label: 'Empresas atendidas', highlight: false },
  { id: 'projects', value: 267, prefix: '+', suffix: '', label: 'Projetos entregues', highlight: false },
];

export const STORY_CASES = [
  {
    id: 'moreira',
    name: 'Moreira Construção',
    handle: '@moreiraconstrucaoo',
    segment: 'Materiais para Construção',
    image: '/cases/moreira-reel.jpg',
    metric: '5,8M Views',
    caption: 'Reel viral publicado no @agenciapvsmarketing.',
    summary:
      'Produção presencial e estratégia de conteúdo orgânico + distribuição gerando mais de 5,8 milhões de visualizações em um único Reel.',
    tags: ['5,8M Visualizações', 'Produção & Reels', 'Alcance Orgânico'],
  },
  {
    id: 'jms',
    name: 'Muros e Lajes JMS',
    handle: '@muroslajes_santos',
    segment: 'Pré-moldados & Lajes',
    image: '/cases/muroslajes-reel.jpg',
    metric: '3,5M Views',
    caption: 'Captação em obra & demanda regional.',
    summary:
      'Captação presencial em obra e roteiros estratégicos fortalecendo a autoridade de uma empresa tradicional com mais de 3,5 milhões de visualizações.',
    tags: ['3,5M Visualizações', 'Captação em Obra', 'Demanda Regional'],
  },
  {
    id: 'fergus',
    name: 'Fergus Bigornas',
    handle: '@fergus.ind',
    segment: 'Indústria & Cutelaria',
    image: '/cases/fergus-ig.jpg',
    metric: '8.488 seguidores',
    caption: 'Indústria com alcance nacional e internacional.',
    summary:
      'Posicionamento profissional no Instagram conectando fabricação própria, catálogo de produtos e vendas para todo o Brasil.',
    tags: ['8.488 Seguidores', 'Posicionamento B2B', 'Alcance Nacional'],
  },
  {
    id: 'casadamamis',
    name: 'Casa da Mamis',
    handle: '@casadamamisoficial',
    segment: 'Alimentação & Delivery',
    image: '/cases/casadamamis-ig.jpg',
    metric: 'Pedidos Diários',
    caption: 'Criativos estratégicos e tráfego local.',
    summary:
      'Organização visual do feed, criativos de alto apetite e campanhas geolocalizadas para gerar pedidos diários no WhatsApp.',
    tags: ['Social Media', 'Criativos', 'Tráfego Local'],
  },
  {
    id: 'lubru',
    name: 'Lubru Odontologia',
    handle: '@lubruodontologia',
    segment: 'Odontologia Reabilitadora',
    image: '/cases/lubru-criativo.png',
    metric: 'Captação Pacientes',
    caption: 'Roteiros, social media e tráfego pago.',
    summary:
      'Comunicação clara e humanizada em Atibaia-SP para educar pacientes e gerar agendamentos qualificados de avaliação.',
    tags: ['Social Media', 'Roteiros', 'Meta Ads'],
  },
];

export const MARKETING_SERVICES = [
  {
    num: '01',
    tag: 'Posicionamento',
    title: 'Social Media & Roteiros',
    description:
      'Planejamento editorial, roteiros de Reels baseados nas dúvidas reais do cliente e design alinhado à marca.',
    deliverables: ['Linha editorial e calendário', 'Roteiros comerciais e Reels', 'Design estratégico'],
    icon: Users,
  },
  {
    num: '02',
    tag: 'Audiovisual',
    title: 'Captação de Imagens & Drone',
    description:
      'Produção presencial de fotos comerciais, vídeos dinâmicos e imagens aéreas 4K para mostrar sua estrutura real.',
    deliverables: ['Captação presencial na empresa', 'Imagens aéreas com drone', 'Edição de alta retenção'],
    icon: Camera,
  },
  {
    num: '03',
    tag: 'Tecnologia Web',
    title: 'Sites de Alta Conversão',
    description:
      'Páginas rápidas, responsivas e objetivas com SEO local e botão direto para o atendimento comercial.',
    deliverables: ['Design exclusivo e mobile', 'SEO local e velocidade', 'Integração com WhatsApp e Pixel'],
    icon: Globe,
  },
  {
    num: '04',
    tag: 'Mídia Paga',
    title: 'Gestão de Tráfego Pago',
    description:
      'Campanhas no Google Ads (para quem já busca seu serviço) e Meta Ads (Instagram e Facebook) com otimização contínua.',
    deliverables: ['Google Ads (Rede de Pesquisa)', 'Meta Ads segmentado', 'Otimização semanal de leads'],
    icon: TrendingUp,
  },
];

export const COMMERCIAL_SERVICES = [
  {
    num: '05',
    tag: 'Automação',
    title: 'Fluxos de Atendimento',
    description:
      'Triagem automática, respostas iniciais rápidas e follow-up organizado para manter o lead aquecido.',
    deliverables: ['Triagem inicial automática', 'Follow-up no WhatsApp', 'Menos perda por demora'],
    icon: Bot,
  },
  {
    num: '06',
    tag: 'Estruturação Comercial',
    title: 'Funil, Scripts & Cadência',
    description:
      'Desenho das etapas comerciais, roteiros de abordagem e rotina clara de acompanhamento de orçamentos.',
    deliverables: ['Etapas de vendas definidas', 'Scripts de abordagem', 'Rotina de follow-up'],
    icon: GitBranch,
  },
  {
    num: '07',
    tag: 'Treinamento de Equipe',
    title: 'Capacitação Prática',
    description:
      'Treinamento do time de atendimento e vendas focado em condução de conversa, objeções e fechamento.',
    deliverables: ['Treinamento de atendimento', 'Contorno de objeções', 'Padronização da equipe'],
    icon: GraduationCap,
  },
  {
    num: '08',
    tag: 'CRM Próprio',
    title: 'Gestão & Previsibilidade',
    description:
      'Plataforma própria para centralizar contatos, organizar negociações por etapa e acompanhar indicadores reais.',
    deliverables: ['Funil visual por etapa', 'Histórico completo de leads', 'Indicadores em tempo real'],
    icon: Database,
  },
];

export const FLOW_STAGES = [
  {
    step: 'ETAPA 01',
    title: 'Atração',
    description:
      'Reels, audiovisual, drone e anúncios no Google & Meta colocam sua marca na frente do comprador.',
    highlight: false,
  },
  {
    step: 'ETAPA 02',
    title: 'Captura',
    description:
      'Site rápido e WhatsApp com automação recebem e qualificam o contato em segundos.',
    highlight: false,
  },
  {
    step: 'ETAPA 03',
    title: 'Gestão no CRM',
    description:
      'Todo lead entra organizado por etapa no CRM próprio, com histórico e lembretes de retorno.',
    highlight: false,
  },
  {
    step: 'ETAPA 04',
    title: 'Conversão',
    description:
      'Equipe treinada conduz o atendimento com script e processo para fechar com consistência.',
    highlight: true,
  },
];

export const FAQS = [
  {
    question: 'Preciso contratar todas as 8 frentes de uma vez?',
    answer:
      'Não. Fazemos um diagnóstico inicial para identificar o ponto mais urgente da sua empresa e evoluímos etapa por etapa.',
  },
  {
    question: 'Vocês atendem presencialmente na minha empresa?',
    answer:
      'Sim. Atendemos Atibaia, Bragança Paulista e região com captação presencial, reuniões de alinhamento e treinamento de equipe.',
  },
  {
    question: 'Como funciona o CRM próprio e a automação?',
    answer:
      'Organizamos a entrada dos leads do tráfego e do site em um funil visual no CRM próprio da PVS, com automações iniciais para agilizar o primeiro contato.',
  },
  {
    question: 'Como faço para receber uma proposta?',
    answer:
      'Não enviamos pacotes genéricos sem entender sua operação. Agende uma reunião gratuita de diagnóstico pelo WhatsApp para montarmos o plano sob medida.',
  },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'p-site-lubru',
    title: 'Site Institucional — Lubru Odontologia',
    category: 'Sites',
    image: '/portfolio/site-lubru.jpg',
    subtitle: 'Landing page de alta conversão integrada ao WhatsApp em Atibaia',
  },
  {
    id: 'p-captacao-autocenter',
    title: 'Captação Presencial — Auto Center',
    category: 'Captação & Bastidores',
    image: '/portfolio/captacao-autocenter.jpg',
    subtitle: 'Gravação profissional na oficina para Reels e anúncios',
  },
  {
    id: 'p-criativo-construforti-obras',
    title: 'Mascote 3D & Obras — Construforti',
    category: 'Criativos',
    image: '/portfolio/criativo-construforti-obras.jpg',
    subtitle: 'Criativo comercial com personagem 3D e chamada para cotação',
  },
  {
    id: 'p-criativo-fergus-gold',
    title: 'Catálogo Linha Gold — Fergus Alumínio',
    category: 'Criativos',
    image: '/portfolio/criativo-fergus-gold.jpg',
    subtitle: 'Peça B2B focada em esquadrias e cotação direta',
  },
  {
    id: 'p-captacao-clinica',
    title: 'Captação em Consultório — Estética',
    category: 'Captação & Bastidores',
    image: '/portfolio/captacao-clinica.jpg',
    subtitle: 'Produção de vídeo com câmera dedicada e áudio sem fio',
  },
  {
    id: 'p-criativo-jms-muro',
    title: 'Muro Pré-Moldado — JMS',
    category: 'Criativos',
    image: '/portfolio/criativo-jms-muro.jpg',
    subtitle: 'Comunicação visual com mascote 3D e foco em metragem',
  },
  {
    id: 'p-captacao-gastronomia',
    title: 'Fotografia Gastronômica — Casa da Mamis',
    category: 'Captação & Bastidores',
    image: '/portfolio/captacao-gastronomia.jpg',
    subtitle: 'Captação real de pratos para aumentar apetite e pedidos',
  },
  {
    id: 'p-criativo-morumbi-conexao',
    title: 'Campanha Hidráulica — Morumbi',
    category: 'Criativos',
    image: '/portfolio/criativo-morumbi-conexao.jpg',
    subtitle: 'Criativo com personagem 3D e envio de lista pelo WhatsApp',
  },
  {
    id: 'p-criativo-lubru-limpeza',
    title: 'Avaliação & Limpeza — Lubru',
    category: 'Criativos',
    image: '/portfolio/criativo-lubru-limpeza.jpg',
    subtitle: 'Design educativo para conversão de pacientes',
  },
  {
    id: 'p-criativo-fergus-kit',
    title: 'Kit Base Forte — Fergus Bigornas',
    category: 'Criativos',
    image: '/portfolio/criativo-fergus-kit.jpg',
    subtitle: 'Campanha promocional para e-commerce nacional',
  },
  {
    id: 'p-captacao-restaurante',
    title: 'Bastidores & Gravação — Casa da Mamis',
    category: 'Captação & Bastidores',
    image: '/portfolio/captacao-restaurante.jpg',
    subtitle: 'Gravação presencial em restaurante para conteúdo diário',
  },
  {
    id: 'p-criativo-mamis-whatsapp',
    title: 'Pedido via WhatsApp — Casa da Mamis',
    category: 'Criativos',
    image: '/portfolio/criativo-mamis-whatsapp.jpg',
    subtitle: 'Peça de conversão direta para delivery no almoço',
  },
  {
    id: 'p-criativo-lubru-protese',
    title: 'Prótese Protocolo — Lubru',
    category: 'Criativos',
    image: '/portfolio/criativo-lubru-protese.jpg',
    subtitle: 'Conteúdo técnico acessível para reabilitação oral',
  },
  {
    id: 'p-criativo-construforti-black',
    title: 'Black Friday — Construforti',
    category: 'Criativos',
    image: '/portfolio/criativo-construforti-black.jpg',
    subtitle: 'Oferta de alto impacto visual para varejo local',
  },
  {
    id: 'p-criativo-morumbi-piso',
    title: 'Piso São Tomé — Morumbi',
    category: 'Criativos',
    image: '/portfolio/criativo-morumbi-piso.jpg',
    subtitle: 'Apresentação de produto para área externa e orçamento',
  },
  {
    id: 'p-criativo-jms-laje',
    title: 'Laje Painel — JMS',
    category: 'Criativos',
    image: '/portfolio/criativo-jms-laje.jpg',
    subtitle: 'Criativo técnico para cotação de projetos e obras',
  },
  {
    id: 'p-criativo-fergus-peca',
    title: 'Peça Certa B2B — Fergus Alumínio',
    category: 'Criativos',
    image: '/portfolio/criativo-fergus-peca.jpg',
    subtitle: 'Educação do comprador B2B para agilizar orçamentos',
  },
  {
    id: 'p-criativo-construforti-lista',
    title: 'Prepare a Lista — Construforti',
    category: 'Criativos',
    image: '/portfolio/criativo-construforti-lista.jpg',
    subtitle: 'Aquecimento de campanha sazonal com CTA para WhatsApp',
  },
  {
    id: 'p-criativo-morumbi-black',
    title: 'Black Morumbi — Materiais',
    category: 'Criativos',
    image: '/portfolio/criativo-morumbi-black.jpg',
    subtitle: 'Campanha promocional para giro de estoque',
  },
  {
    id: 'p-criativo-mamis-almoco',
    title: 'Cardápio do Dia — Casa da Mamis',
    category: 'Criativos',
    image: '/portfolio/criativo-mamis-almoco.jpg',
    subtitle: 'Visual gastronômico para anúncios geolocalizados',
  },
  {
    id: 'p-criativo-mamis-natal',
    title: 'Campanha Sazonal — Casa da Mamis',
    category: 'Criativos',
    image: '/portfolio/criativo-mamis-natal.jpg',
    subtitle: 'Peça institucional de relacionamento e marca',
  },
  {
    id: 'p-criativo-fergus-black',
    title: 'Kits Black Friday — Fergus Bigornas',
    category: 'Criativos',
    image: '/portfolio/criativo-fergus-black.jpg',
    subtitle: 'Apresentação comparativa de kits e brindes',
  },
];

export const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Reunião de Diagnóstico',
    description: 'Mapeamos sua presença atual, canais de aquisição e gargalos comerciais.',
  },
  {
    step: '02',
    title: 'Proposta Sob Medida',
    description: 'Apresentamos o plano ideal em PDF para o momento e porte da sua empresa.',
  },
  {
    step: '03',
    title: 'Contrato & Briefing',
    description: 'Formalizamos a parceria e coletamos todas as informações e acessos da marca.',
  },
  {
    step: '04',
    title: 'Captação & Escala',
    description: 'Entramos em campo com produção, tráfego, automação, CRM e treinamento.',
  },
];

export const DIAGNOSTIC_OPTIONS = [
  'Social Media & Roteiros',
  'Captação de Imagens & Drone',
  'Site Profissional / Landing Page',
  'Tráfego Pago (Google & Meta Ads)',
  'Automação no WhatsApp',
  'Estruturação Comercial',
  'Treinamento de Equipe',
  'CRM Próprio PVS',
];

