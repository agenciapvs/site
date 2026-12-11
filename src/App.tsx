import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Instagram,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  BRAND,
  METRICS,
  STORY_CASES,
  MARKETING_SERVICES,
  COMMERCIAL_SERVICES,
  FLOW_STAGES,
  FAQS,
  PORTFOLIO_ITEMS,
  ONBOARDING_STEPS,
  DIAGNOSTIC_OPTIONS,
} from './constants';

const AnimatedNumber = ({
  target,
  prefix = '',
  suffix = '',
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#quem-somos', label: 'Quem Somos' },
    { href: '#casos', label: 'Casos Reais' },
    { href: '#servicos', label: 'O Que Fazemos' },
    { href: '#fluxo', label: 'Fluxo' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <nav
      className={`sticky top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF9F6]/92 backdrop-blur-lg py-3.5 border-b border-black/10 shadow-sm'
          : 'bg-[#FAF9F6]/80 backdrop-blur-md py-4 border-b border-black/5'
      }`}
    >
      <div className="container mx-auto max-w-6xl px-5 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3">
          <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-[#111111]">
            AGÊNCIA <span className="text-[#ad07d7]">PVS</span>
          </span>
          <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.18em] text-black/45 border-l border-black/15 pl-3">
            Marketing &amp; Comercial
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7 font-medium text-sm text-black/65">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#ad07d7] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-[#ad07d7] hover:bg-[#32093b] text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 shadow-sm"
          >
            Agendar Diagnóstico <ArrowRight size={14} />
          </a>
        </div>

        <button
          className="md:hidden text-[#111111] p-2 rounded-lg hover:bg-black/5 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Abrir menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="absolute top-full left-0 w-full bg-[#FAF9F6] border-b border-black/10 p-6 flex flex-col gap-4 md:hidden shadow-lg"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-base font-semibold text-[#111111] hover:text-[#ad07d7]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="btn-primary mt-2 text-center text-sm"
            >
              Agendar Diagnóstico <ArrowRight size={16} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 bg-grid-light overflow-hidden">
    <div className="container mx-auto max-w-6xl px-5">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] text-[#111111] mb-5">
              Posicionamento que atrai.{' '}
              <span className="text-[#ad07d7]">Estrutura que converte.</span>
            </h1>

            <p className="text-base sm:text-lg text-black/65 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Unimos produção de conteúdo, tráfego pago, automação, treinamento comercial e CRM
              próprio para empresas que buscam crescimento organizado.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start mb-10">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm sm:text-base"
              >
                Agendar Reunião e Diagnóstico <ArrowRight size={17} />
              </a>
              <a href="#casos" className="btn-secondary text-sm sm:text-base">
                Ver Casos Reais
              </a>
            </div>

            <div className="card-white grid grid-cols-2 sm:grid-cols-4 gap-5 p-5 max-w-2xl mx-auto lg:mx-0">
              {METRICS.map((m) => (
                <div key={m.id}>
                  <p
                    className={`font-display text-2xl sm:text-3xl font-extrabold ${
                      m.highlight ? 'text-[#ad07d7]' : 'text-[#111111]'
                    }`}
                  >
                    <AnimatedNumber target={m.value} prefix={m.prefix} suffix={m.suffix} />
                  </p>
                  <p className="text-[11px] font-semibold text-black/55 mt-0.5 leading-tight">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex-1 w-full max-w-md lg:max-w-md"
        >
          <div className="card-white p-5 sm:p-6 relative bg-gradient-to-b from-white to-[#FAF9F6]">
            <img
              src="/pvs-boneco-hero.png"
              alt="Agência PVS - Estratégia Digital e Comercial"
              className="w-full h-auto max-h-[390px] object-contain mx-auto"
            />
            <div className="mt-4 pt-4 border-t border-black/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-[#111111]">{BRAND.instagramHandle}</span>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#ad07d7]/10 text-[#ad07d7]">
                +10M Visualizações
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const AboutSection = () => (
  <section id="quem-somos" className="py-16 md:py-20 bg-white border-y border-black/10">
    <div className="container mx-auto max-w-6xl px-5">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#ad07d7]">
            Quem Somos
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight mt-2 mb-4">
            Mais de <span className="text-[#ad07d7]">25 clientes ativos</span> na região operando com
            método.
          </h2>
          <p className="text-sm sm:text-base text-black/70 leading-relaxed mb-4">
            A Agência PVS nasceu em Atibaia com uma visão prática: marketing só gera retorno real
            quando conversa diretamente com o comercial da empresa.
          </p>
          <p className="text-sm sm:text-base text-black/70 leading-relaxed">
            Em vez de entregar peças isoladas, estruturamos toda a jornada — da captação presencial
            dentro da sua empresa até o controle de vendas no CRM.
          </p>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl bg-[#32093b] text-white p-6 shadow-lg">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-fuchsia-300 mb-1.5">
              Presença Local &amp; Estratégia
            </p>
            <h3 className="text-xl font-bold text-white mb-1.5">
              Equipe presencial na sua operação
            </h3>
            <p className="text-sm text-white/75 leading-relaxed">
              Vamos até a empresa para gravar, fotografar e entender o atendimento real de perto.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="card-white p-5">
              <span className="text-[11px] font-extrabold text-[#ad07d7] tracking-widest">
                ATRAÇÃO
              </span>
              <h4 className="text-base font-bold mt-1.5 mb-1">Visibilidade Diária</h4>
              <p className="text-xs text-black/60 leading-relaxed">
                Conteúdo, audiovisual e mídia paga alinhados.
              </p>
            </div>
            <div className="card-white p-5">
              <span className="text-[11px] font-extrabold text-[#ad07d7] tracking-widest">
                CONVERSÃO
              </span>
              <h4 className="text-base font-bold mt-1.5 mb-1">Processo Comercial</h4>
              <p className="text-xs text-black/60 leading-relaxed">
                Automação, treinamento e CRM próprio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ContrastSection = () => (
  <section className="py-16 md:py-20">
    <div className="container mx-auto max-w-6xl px-5">
      <div className="max-w-3xl mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#ad07d7]">
          Por que estruturar?
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight mt-2 mb-3">
          Boas empresas perdem espaço quando{' '}
          <span className="text-[#ad07d7]">marketing e vendas não se conectam.</span>
        </h2>
        <p className="text-sm sm:text-base text-black/65">
          O cliente pesquisa, compara em segundos e escolhe quem passa mais profissionalismo e
          responde melhor.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card-white p-7">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-black/50 mb-5">
            Cenário Comum (Sem Estrutura)
          </p>
          <ul className="space-y-3.5 text-sm text-black/75">
            {[
              'Redes sociais e site que não refletem o porte real da empresa',
              'Anúncios rodando sem página ou filtro para qualificar o contato',
              'Leads demoram para ser respondidos e esfriam no WhatsApp',
              'Falta de histórico: ninguém acompanha quantos orçamentos ficaram pelo caminho',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-black/25 mt-2 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-[#ad07d7]/[0.04] border border-[#ad07d7]/25 p-7">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#ad07d7] mb-5">
            Operação Conectada PVS
          </p>
          <ul className="space-y-3.5 text-sm text-[#111111]">
            {[
              'Posicionamento visual forte com fotos, vídeos reais e drone',
              'Google e Meta Ads direcionando demanda para o canal certo',
              'Automação organizando o primeiro atendimento com agilidade',
              'CRM próprio + equipe treinada acompanhando cada negociação até o fechamento',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="text-[#ad07d7] flex-shrink-0 mt-0.5" size={17} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const StoriesCasesSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STORY_CASES[activeIdx];

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + STORY_CASES.length) % STORY_CASES.length);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % STORY_CASES.length);

  return (
    <section id="casos" className="py-16 md:py-24 bg-white border-y border-black/10">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#ad07d7]">
              Provas no {BRAND.instagramHandle}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
              Casos Reais em Stories
            </h2>
            <p className="text-sm text-black/60 mt-1">
              Toque em um cliente para ver resultados, recortes reais do Instagram e entregas
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-[#FAF9F6] border border-black/10 hover:border-[#ad07d7] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Case anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-[#FAF9F6] border border-black/10 hover:border-[#ad07d7] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Próximo case"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Story Rings */}
        <div className="flex gap-5 overflow-x-auto no-scrollbar pb-5">
          {STORY_CASES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                onClick={() => setActiveIdx(idx)}
                className="flex flex-col items-center gap-2 flex-shrink-0 w-24 cursor-pointer group"
              >
                <div
                  className={`transition-transform ${
                    isActive
                      ? 'story-ring-active scale-105'
                      : 'story-ring-idle group-hover:opacity-80'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover bg-white border-2 border-white"
                  />
                </div>
                <span
                  className={`text-xs font-semibold text-center leading-tight line-clamp-2 ${
                    isActive ? 'text-[#ad07d7]' : 'text-black/70'
                  }`}
                >
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Story Viewer */}
        <div className="bg-[#FAF9F6] border border-black/10 rounded-3xl p-5 sm:p-9">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 flex justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0.6, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.6 }}
                  transition={{ duration: 0.22 }}
                  className="relative w-full max-w-[300px] aspect-[9/16] rounded-[28px] overflow-hidden bg-[#111111] text-white shadow-xl border-[3px] border-[#ad07d7]"
                >
                  {/* Progress Bars */}
                  <div className="absolute top-3 left-3 right-3 z-20 flex gap-1.5">
                    {STORY_CASES.map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-1 flex-1 rounded-full ${
                          idx <= activeIdx ? 'bg-white' : 'bg-white/35'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Story Header */}
                  <div className="absolute top-6 left-3 right-3 z-20 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={current.image}
                        alt={current.name}
                        className="w-8 h-8 rounded-full object-cover border border-white/40"
                      />
                      <div>
                        <p className="text-xs font-bold leading-tight text-white">{current.name}</p>
                        <p className="text-[10px] text-white/75">{current.handle}</p>
                      </div>
                    </div>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#ad07d7] font-bold">
                      Case PVS
                    </span>
                  </div>

                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/60" />

                  <div className="absolute bottom-5 left-4 right-4 z-20">
                    <p className="font-display text-2xl font-extrabold text-white mb-1">
                      {current.metric}
                    </p>
                    <p className="text-xs text-white/85 leading-snug">{current.caption}</p>
                  </div>

                  <button
                    onClick={handlePrev}
                    className="absolute inset-y-12 left-0 w-1/3 z-10 cursor-pointer"
                    aria-label="Anterior"
                  />
                  <button
                    onClick={handleNext}
                    className="absolute inset-y-12 right-0 w-1/3 z-10 cursor-pointer"
                    aria-label="Próximo"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="md:col-span-7">
              <span className="inline-block py-1 px-3 rounded-full bg-[#ad07d7]/10 text-[#ad07d7] text-xs font-bold uppercase tracking-wider mb-3">
                {current.segment}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mb-2">
                {current.name}
              </h3>
              <p className="text-xs font-semibold text-black/45 mb-4">{current.handle}</p>
              <p className="text-sm sm:text-base text-black/70 leading-relaxed mb-6 max-w-xl">
                {current.summary}
              </p>

              <div className="mb-7">
                <p className="text-[11px] font-bold uppercase tracking-wider text-black/45 mb-2.5">
                  Destaques do Case
                </p>
                <div className="flex flex-wrap gap-2">
                  {current.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-xs font-semibold text-[#111111]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-black/10">
                <button
                  onClick={handlePrev}
                  className="px-4 py-2 rounded-full bg-white border border-black/10 hover:border-[#ad07d7] text-xs font-bold cursor-pointer"
                >
                  ← Anterior
                </button>
                <button
                  onClick={handleNext}
                  className="px-5 py-2 rounded-full bg-[#ad07d7] hover:bg-[#32093b] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Próximo Case →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const allServices = [...MARKETING_SERVICES, ...COMMERCIAL_SERVICES];
  const [selectedNum, setSelectedNum] = useState('01');
  const active = allServices.find((s) => s.num === selectedNum) || allServices[0];

  return (
    <section id="servicos" className="py-16 md:py-24">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#ad07d7]">
            O Que Fazemos — Soluções Completas
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 mb-3">
            Todas as frentes integradas em um único ecossistema
          </h2>
          <p className="text-sm sm:text-base text-black/65">
            Clique em qualquer serviço abaixo para ver os entregáveis incluídos.
          </p>
        </div>

        {/* Frente 01 - Marketing */}
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-black/45 mb-3">
          Frente 01 — Atração &amp; Posicionamento
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
          {MARKETING_SERVICES.map((service) => {
            const isSelected = service.num === selectedNum;
            return (
              <button
                key={service.num}
                onClick={() => setSelectedNum(service.num)}
                className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#ad07d7] shadow-[0_8px_24px_rgba(173,7,215,0.14)]'
                    : 'bg-white border-black/10 hover:border-[#ad07d7]/45'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-xs font-extrabold text-[#ad07d7]">
                    {service.num} · {service.tag.toUpperCase()}
                  </span>
                  <service.icon size={18} className="text-[#ad07d7]" />
                </div>
                <h3 className="text-base font-bold text-[#111111] mb-1.5">{service.title}</h3>
                <p className="text-xs text-black/60 leading-relaxed">{service.description}</p>
              </button>
            );
          })}
        </div>

        {/* Frente 02 - Comercial, Automação & CRM */}
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-black/45 mb-3">
          Frente 02 — Comercial, Automação &amp; CRM
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {COMMERCIAL_SERVICES.map((service) => {
            const isSelected = service.num === selectedNum;
            return (
              <button
                key={service.num}
                onClick={() => setSelectedNum(service.num)}
                className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#ad07d7]/[0.06] border-[#ad07d7] shadow-[0_8px_24px_rgba(173,7,215,0.14)]'
                    : 'bg-[#ad07d7]/[0.03] border-[#ad07d7]/20 hover:border-[#ad07d7]/55'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-xs font-extrabold text-[#ad07d7]">
                    {service.num} · {service.tag.toUpperCase()}
                  </span>
                  <service.icon size={18} className="text-[#ad07d7]" />
                </div>
                <h3 className="text-base font-bold text-[#111111] mb-1.5">{service.title}</h3>
                <p className="text-xs text-black/65 leading-relaxed">{service.description}</p>
              </button>
            );
          })}
        </div>

        {/* Selected Service Detail Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.num}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="card-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-[#ad07d7]/30"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#ad07d7]">
                {active.num} · {active.tag}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold mt-1 mb-3">{active.title}</h3>
              <div className="flex flex-wrap gap-2.5">
                {active.deliverables.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF9F6] border border-black/10 text-xs font-semibold text-[#111111]"
                  >
                    <CheckCircle2 size={14} className="text-[#ad07d7]" /> {d}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm flex-shrink-0"
            >
              Incluir no Diagnóstico <ArrowRight size={16} />
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

const FlowSection = () => (
  <section id="fluxo" className="py-16 md:py-20 bg-white border-y border-black/10">
    <div className="container mx-auto max-w-6xl px-5">
      <div className="max-w-3xl mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#ad07d7]">
          Fluxo Integrado
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 mb-3">
          Uma jornada única da <span className="text-[#ad07d7]">atenção ao fechamento</span>
        </h2>
        <p className="text-sm sm:text-base text-black/65">
          Cada etapa alimenta a próxima — sem pontas soltas entre marketing e vendas.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {FLOW_STAGES.map((stage) => (
          <div
            key={stage.step}
            className={`rounded-2xl p-6 ${
              stage.highlight
                ? 'bg-[#32093b] text-white shadow-lg'
                : 'bg-[#FAF9F6] border border-black/10 text-[#111111]'
            }`}
          >
            <span
              className={`font-display text-[11px] font-extrabold tracking-widest ${
                stage.highlight ? 'text-fuchsia-300' : 'text-[#ad07d7]'
              }`}
            >
              {stage.step}
            </span>
            <h3
              className={`text-lg font-bold mt-2 mb-2 ${
                stage.highlight ? 'text-white' : 'text-[#111111]'
              }`}
            >
              {stage.title}
            </h3>
            <p
              className={`text-xs sm:text-sm leading-relaxed ${
                stage.highlight ? 'text-white/80' : 'text-black/65'
              }`}
            >
              {stage.description}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-[#ad07d7]/[0.05] border border-[#ad07d7]/25 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-display text-sm sm:text-base font-bold text-[#32093b]">
          Implementação gradual: começamos pelo ponto mais urgente da sua empresa e evoluímos etapa
          por etapa.
        </p>
        <span className="px-4 py-1.5 rounded-full bg-[#ad07d7] text-white text-xs font-bold uppercase tracking-wider flex-shrink-0">
          Sob Medida
        </span>
      </div>
    </div>
  </section>
);

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="card-white px-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex justify-between items-center text-left gap-4 cursor-pointer"
      >
        <span className="text-sm sm:text-base font-bold text-[#111111]">{question}</span>
        <ChevronDown
          size={18}
          className={`text-[#ad07d7] flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-black/65 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQSection = () => (
  <section id="faq" className="py-16 md:py-20">
    <div className="container mx-auto max-w-4xl px-5">
      <div className="text-center mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#ad07d7]">
          Dúvidas
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">Perguntas Frequentes</h2>
      </div>
      <div className="space-y-3.5">
        {FAQS.map((faq) => (
          <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="py-10 pb-20">
    <div className="container mx-auto max-w-6xl px-5">
      <div className="rounded-3xl bg-[#32093b] text-white p-8 sm:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-xl">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-300 mb-3">
            Reunião de Diagnóstico
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4">
            Agende sua reunião e ganhe um diagnóstico completo
          </h2>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            Analisamos seu posicionamento digital, canais de aquisição e processo comercial para
            indicar o melhor caminho para o momento da sua empresa — sem compromisso.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 flex-shrink-0">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full bg-[#ad07d7] hover:bg-fuchsia-500 text-white font-bold text-sm sm:text-base transition-colors shadow-lg flex items-center gap-2"
          >
            Agendar no WhatsApp <ArrowRight size={18} />
          </a>
          <div className="text-xs text-white/75 space-y-1">
            <div>
              WhatsApp: <strong>{BRAND.phoneDisplay}</strong>
            </div>
            <div>
              Instagram: <strong>{BRAND.instagramHandle}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white border-t border-black/10 py-14">
    <div className="container mx-auto max-w-6xl px-5">
      <div className="grid md:grid-cols-4 gap-10 mb-10">
        <div className="md:col-span-2">
          <div className="font-display font-extrabold text-2xl tracking-tight text-[#111111] mb-3">
            AGÊNCIA <span className="text-[#ad07d7]">PVS</span>
          </div>
          <p className="text-sm text-black/60 max-w-sm mb-5 leading-relaxed">
            Marketing estratégico, audiovisual, automação, treinamento comercial e CRM próprio em{' '}
            {BRAND.location}.
          </p>
          <div className="flex gap-3">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#FAF9F6] border border-black/10 flex items-center justify-center text-[#111111] hover:bg-[#ad07d7] hover:text-white transition-all"
              aria-label="Instagram Agência PVS"
            >
              <Instagram size={18} />
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="w-10 h-10 rounded-full bg-[#FAF9F6] border border-black/10 flex items-center justify-center text-[#111111] hover:bg-[#ad07d7] hover:text-white transition-all"
              aria-label="Email Agência PVS"
            >
              <Mail size={18} />
            </a>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#FAF9F6] border border-black/10 flex items-center justify-center text-[#111111] hover:bg-emerald-500 hover:text-white transition-all"
              aria-label="WhatsApp Agência PVS"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Navegação</h4>
          <ul className="space-y-2.5 text-sm text-black/65">
            <li>
              <a href="#quem-somos" className="hover:text-[#ad07d7] transition-colors">
                Quem Somos
              </a>
            </li>
            <li>
              <a href="#casos" className="hover:text-[#ad07d7] transition-colors">
                Casos Reais
              </a>
            </li>
            <li>
              <a href="#servicos" className="hover:text-[#ad07d7] transition-colors">
                O Que Fazemos
              </a>
            </li>
            <li>
              <a href="#fluxo" className="hover:text-[#ad07d7] transition-colors">
                Fluxo Integrado
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-[#ad07d7] transition-colors">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Contato</h4>
          <ul className="space-y-3 text-sm text-black/65">
            <li className="flex items-center gap-2.5">
              <MessageCircle size={16} className="text-[#ad07d7] flex-shrink-0" />
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ad07d7] transition-colors"
              >
                {BRAND.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Instagram size={16} className="text-[#ad07d7] flex-shrink-0" />
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ad07d7] transition-colors"
              >
                {BRAND.instagramHandle}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-[#ad07d7] flex-shrink-0" />
              <a
                href={`mailto:${BRAND.email}`}
                className="hover:text-[#ad07d7] transition-colors break-all"
              >
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin size={16} className="text-[#ad07d7] flex-shrink-0" />
              <span>{BRAND.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-black/10 text-center text-black/45 text-xs">
        <p>© {new Date().getFullYear()} Agência PVS Marketing Estratégico. Todos os direitos reservados.</p>
      </div>
    </div>
  </footer>
);

const WhatsAppFloatingButton = () => (
  <motion.a
    href={BRAND.whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.94 }}
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-[#5ff034] to-[#25d366] text-white rounded-full shadow-[0_6px_20px_rgba(37,211,102,0.4)] flex items-center justify-center transition-all"
    aria-label="Falar no WhatsApp"
  >
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  </motion.a>
);

const PortfolioGallerySection = () => {
  const categories = ['Todos', 'Criativos', 'Captação & Bastidores', 'Sites'];
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [showAll, setShowAll] = useState(false);
  const [selectedItem, setSelectedItem] = useState<(typeof PORTFOLIO_ITEMS)[number] | null>(null);

  const filtered =
    activeCategory === 'Todos'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const visibleItems =
    activeCategory === 'Todos' && !showAll ? filtered.slice(0, 8) : filtered;

  return (
    <section id="portfolio" className="py-16 md:py-24">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#ad07d7]">
              Portfólio Visual
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
              Explore nossos trabalhos
            </h2>
            <p className="text-sm sm:text-base text-black/60 mt-1">
              Filtre por categoria e clique em qualquer entrega para ampliar
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setShowAll(false);
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#ad07d7] text-white shadow-sm'
                    : 'bg-white border border-black/10 text-black/65 hover:border-[#ad07d7]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence>
            {visibleItems.map((item) => (
              <motion.button
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedItem(item)}
                className="card-white card-white-hover overflow-hidden text-left group cursor-pointer flex flex-col"
              >
                <div className="relative h-52 w-full overflow-hidden bg-black/5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold text-[#ad07d7] shadow-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[#111111] mb-1">{item.title}</h3>
                  <p className="text-xs text-black/60 leading-relaxed">{item.subtitle}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {activeCategory === 'Todos' && filtered.length > 8 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-secondary inline-flex text-xs sm:text-sm"
            >
              {showAll ? 'Mostrar menos trabalhos' : `Ver todos os trabalhos (${filtered.length})`}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl"
            >
              <div className="relative bg-[#111111] max-h-[70vh] flex items-center justify-center">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
                  aria-label="Fechar visualização"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#ad07d7]">
                    {selectedItem.category}
                  </span>
                  <h3 className="text-lg font-bold text-[#111111]">{selectedItem.title}</h3>
                  <p className="text-xs text-black/60">{selectedItem.subtitle}</p>
                </div>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs px-5 py-2.5 flex-shrink-0"
                >
                  Quero algo assim
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const OnboardingJourneySection = () => (
  <section className="py-16 md:py-20 bg-white border-y border-black/10">
    <div className="container mx-auto max-w-6xl px-5">
      <div className="max-w-3xl mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#ad07d7]">
          Como Começamos
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 mb-2">
          Do primeiro contato ao projeto no ar
        </h2>
        <p className="text-sm sm:text-base text-black/60">
          Um processo claro e transparente antes e depois de você fechar com a PVS.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {ONBOARDING_STEPS.map((item) => (
          <div key={item.step} className="card-white p-6 relative">
            <div className="w-10 h-10 rounded-xl bg-[#ad07d7]/10 text-[#ad07d7] font-display font-extrabold text-sm flex items-center justify-center mb-4">
              {item.step}
            </div>
            <h3 className="text-base font-bold text-[#111111] mb-2">{item.title}</h3>
            <p className="text-xs sm:text-sm text-black/65 leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const InteractiveDiagnosticBuilder = () => {
  const [companyName, setCompanyName] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([
    'Tráfego Pago (Google & Meta Ads)',
  ]);

  const toggleOption = (option: string) => {
    setSelectedOptions((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const buildWhatsAppLink = () => {
    const companyText = companyName.trim() ? `Empresa: *${companyName.trim()}*\n` : '';
    const listText =
      selectedOptions.length > 0
        ? selectedOptions.map((o) => `• ${o}`).join('\n')
        : '• Diagnóstico geral';
    const message = `Olá! Vim pelo site da Agência PVS e montei meu pré-diagnóstico:\n\n${companyText}Interesses selecionados:\n${listText}\n\nGostaria de agendar minha reunião de diagnóstico!`;
    return `https://wa.me/5511915589705?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="pre-diagnostico" className="py-16 md:py-20">
      <div className="container mx-auto max-w-5xl px-5">
        <div className="card-white p-7 sm:p-10 border-[#ad07d7]/25">
          <div className="max-w-2xl mb-7">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#ad07d7]">
              Pré-Diagnóstico Interativo
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1.5 mb-2">
              Monte o foco da sua reunião em 10 segundos
            </h2>
            <p className="text-sm text-black/60">
              Selecione o que faz sentido para o momento da sua empresa e envie direto para nossa
              equipe no WhatsApp.
            </p>
          </div>

          <div className="mb-6">
            <label
              htmlFor="company-input"
              className="block text-xs font-bold uppercase tracking-wider text-black/55 mb-2"
            >
              Nome da sua empresa (opcional)
            </label>
            <input
              id="company-input"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Ex.: Construtora Silva / Clínica Exemplo"
              className="w-full max-w-md px-4 py-3 rounded-xl bg-[#FAF9F6] border border-black/15 text-sm text-[#111111] focus:outline-none focus:border-[#ad07d7]"
            />
          </div>

          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-black/55 mb-3">
              O que você quer estruturar?
            </p>
            <div className="flex flex-wrap gap-2.5">
              {DIAGNOSTIC_OPTIONS.map((option) => {
                const active = selectedOptions.includes(option);
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => toggleOption(option)}
                    className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer flex items-center gap-2 ${
                      active
                        ? 'bg-[#ad07d7] border-[#ad07d7] text-white shadow-sm'
                        : 'bg-[#FAF9F6] border-black/10 text-[#111111] hover:border-[#ad07d7]/50'
                    }`}
                  >
                    <CheckCircle2
                      size={15}
                      className={active ? 'text-white' : 'text-black/30'}
                    />
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-6 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-black/60">
              <strong>{selectedOptions.length}</strong>{' '}
              {selectedOptions.length === 1 ? 'frente selecionada' : 'frentes selecionadas'} para
              análise na reunião.
            </p>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm"
            >
              Enviar Pré-Diagnóstico no WhatsApp <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111]">
      <Navbar />
      <Hero />
      <AboutSection />
      <ContrastSection />
      <StoriesCasesSection />
      <PortfolioGallerySection />
      <ServicesSection />
      <FlowSection />
      <OnboardingJourneySection />
      <InteractiveDiagnosticBuilder />
      <FAQSection />
      <FinalCTA />
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
