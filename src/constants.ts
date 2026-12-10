import {
  Users,
  Globe,
  TrendingUp,
  Camera,
  Layers,
  Rocket,
  ShieldCheck,
  Zap,
  Eye,
  Briefcase,
  Award,
} from 'lucide-react';

export const BRAND = {
  name: 'Agência PVS',
  tagline: 'Marketing Estratégico & Performance',
  whatsappUrl: 'https://wa.me/5511915589705?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Ag%C3%AAncia%20PVS%20e%20quero%20estruturar%20meu%20marketing.',
  phoneDisplay: '(11) 91558-9705',
  instagramUrl: 'https://www.instagram.com/agenciapvsmarketing/',
  instagramHandle: '@agenciapvsmarketing',
  email: 'socialmediapvs.digital@gmail.com',
  location: 'Atibaia, Bragança Paulista e região',
};

export const METRICS = [
  {
    id: 'views',
    value: 10,
    prefix: '+',
    suffix: 'M',
    label: 'Visualizações Geradas',
    sublabel: 'Alcance orgânico e pago em Reels, anúncios e conteúdos estratégicos.',
    icon: Eye,
    accent: 'from-[#d946ef] to-[#ad07d7]',
  },
  {
    id: 'clients',
    value: 36,
    prefix: '+',
    suffix: '',
    label: 'Clientes Atendidos',
    sublabel: 'Empresas locais e regionais com posicionamento digital estruturado.',
    icon: Briefcase,
    accent: 'from-[#FAF9F6] to-[#d946ef]',
  },
  {
    id: 'projects',
    value: 267,
    prefix: '+',
    suffix: '',
    label: 'Projetos Entregues',
    sublabel: 'Campanhas, sites, produções audiovisuais e estratégias no ar.',
    icon: Award,
    accent: 'from-[#ad07d7] to-[#f0abfc]',
  },
];

export const CLIENTS = [
  { name: 'Construforti', logo: '/construforti.jpeg' },
  { name: 'Fergus', logo: '/fergus.jpeg' },
  { name: 'JMS', logo: '/jms.jpeg' },
  { name: 'Moreira', logo: '/moreira.jpeg' },
  { name: 'Morumbi', logo: '/morumbi.jpeg' },
];

export const SERVICES = [
  {
    id: 'social-media',
    title: 'Social Media & Roteiros',
    shortTitle: 'Social Media',
    badge: 'Posicionamento',
    description:
      'Planejamento editorial, roteiros que respondem às dúvidas reais do seu cliente no WhatsApp e design estratégico para gerar autoridade e constância.',
    deliverables: [
      'Linha editorial e calendário mensal',
      'Roteiros para Reels e vídeos curtos',
      'Design de alto padrão para feed e stories',
      'Análise mensal de métricas e retenção',
    ],
    image: '/socialmedia.jpeg',
    cta: 'Quero estruturar meu Instagram',
    icon: Users,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
  {
    id: 'captacao',
    title: 'Captação de Imagens & Drone',
    shortTitle: 'Captação & Drone',
    badge: 'Produção Audiovisual',
    description:
      'Vamos até sua empresa registrar o acabamento, a equipe e os bastidores em foto profissional e vídeo aéreo com drone para elevar o valor percebido da sua marca.',
    deliverables: [
      'Captação presencial em foto e vídeo',
      'Imagens aéreas em alta resolução com drone',
      'Edição dinâmica pensada para retenção',
      'Banco de mídia exclusivo da sua empresa',
    ],
    image: '/dronepvs.jpeg',
    cta: 'Agendar captação com a PVS',
    icon: Camera,
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
  },
  {
    id: 'sites',
    title: 'Sites de Alta Conversão',
    shortTitle: 'Desenvolvimento Web',
    badge: 'Credibilidade & Vendas',
    description:
      'Desenvolvemos sites rápidos, responsivos e com arquitetura pensada para transformar visitantes em pedidos de orçamento direto no seu WhatsApp.',
    deliverables: [
      'Design exclusivo e 100% responsivo',
      'Velocidade otimizada e SEO técnico',
      'Integração direta com WhatsApp e Pixel',
      'Copywriting focado em conversão',
    ],
    image: '/sitesresponsivospvs.png',
    cta: 'Quero um site profissional',
    icon: Globe,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
  },
  {
    id: 'trafego',
    title: 'Gestão de Tráfego Pago',
    shortTitle: 'Tráfego Pago',
    badge: 'Escala & Leads',
    description:
      'Colocamos sua empresa na frente de quem já está procurando seu serviço no Google e aceleramos sua marca no Instagram e Facebook com foco em retorno real.',
    deliverables: [
      'Campanhas no Google Ads (Rede de Pesquisa)',
      'Anúncios segmentados no Meta Ads',
      'Testes A/B de criativos e públicos',
      'Otimização contínua para menor custo por lead',
    ],
    image: '/socialmediapvs.jpeg',
    cta: 'Descobrir onde anunciar',
    icon: TrendingUp,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
  },
];

export const RESULT_SHOWCASE = [
  {
    id: 'case-1',
    tag: 'Reels & Conteúdo Viral',
    title: 'Alcance Orgânico + Pago',
    metric: '+10M Views',
    submetric: 'Retenção acima da média em vídeos curtos',
    client: 'Ecossistema Agência PVS',
    image: '/socialmediapvs.jpeg',
  },
  {
    id: 'case-2',
    tag: 'Produção & Drone',
    title: 'Autoridade Visual de Marca',
    metric: '4K Aéreo',
    submetric: 'Captação presencial que valoriza o produto',
    client: 'Empresas de Atibaia & Região',
    image: '/dronepvs.jpeg',
  },
  {
    id: 'case-3',
    tag: 'Sites & Landing Pages',
    title: 'Estrutura de Conversão',
    metric: '100% Mobile',
    submetric: 'Páginas rápidas integradas ao WhatsApp',
    client: 'Projetos Web PVS',
    image: '/sitesresponsivospvs.png',
  },
  {
    id: 'case-4',
    tag: 'Social Media Estratégico',
    title: 'Posicionamento Consistente',
    metric: '+36 Empresas',
    submetric: 'Presença digital profissional contínua',
    client: 'Gestão Completa PVS',
    image: '/socialmedia.jpeg',
  },
];

export const METHOD_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico & Base',
    description: 'Analisamos sua empresa, organizamos suas redes sociais e definimos o posicionamento estratégico.',
    tags: ['Posicionamento', 'Identidade'],
    icon: Layers,
  },
  {
    step: '02',
    title: 'Estrutura Profissional',
    description: 'Captamos imagens reais, produzimos conteúdos de autoridade e estruturamos seu site.',
    tags: ['Site & Conteúdo', 'Captação'],
    icon: ShieldCheck,
  },
  {
    step: '03',
    title: 'Aceleração & Tráfego',
    description: 'Ativamos campanhas no Meta Ads e Google Ads para atrair clientes qualificados todos os dias.',
    tags: ['Google Ads', 'Meta Ads'],
    icon: Zap,
  },
  {
    step: '04',
    title: 'Escala Previsível',
    description: 'Integramos todo o ecossistema com otimização contínua para gerar demanda constante.',
    tags: ['Otimização', 'Crescimento'],
    icon: Rocket,
  },
];

export const DIFFERENTIATORS = [
  'Produção e estratégia no mesmo time',
  'Foco em resultados reais, não só curtidas',
  'Atendimento próximo e personalizado',
  'Ecossistema completo: do conteúdo ao anúncio',
];

export const FAQS = [
  {
    question: 'Preciso contratar tudo de uma vez?',
    answer:
      'Não. Você pode começar pelo social media, captação ou site e evoluir para o ecossistema completo conforme o momento da sua empresa.',
  },
  {
    question: 'Vocês atendem negócios locais?',
    answer:
      'Sim! Somos especialistas em empresas de Atibaia, Bragança Paulista e região, com captação presencial e estratégias focadas em atrair clientes reais da sua cidade e região.',
  },
  {
    question: 'Vocês criam os roteiros e conteúdos?',
    answer:
      'Sim. Cuidamos de toda a estratégia, roteirização, captação de foto/vídeo, edição, design e publicação para você focar na operação do seu negócio.',
  },
  {
    question: 'Vocês fazem tráfego pago no Instagram e Google?',
    answer:
      'Sim. Gerenciamos campanhas completas no Instagram, Facebook (Meta Ads) e Google Ads, conectando os anúncios direto ao seu WhatsApp ou site.',
  },
  {
    question: 'Já tenho site ou Instagram, vocês conseguem reformular?',
    answer:
      'Com certeza. Fazemos um diagnóstico completo da sua presença atual e reestruturamos o visual, a comunicação e o funil para gerar mais autoridade e conversão.',
  },
];
