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
  TrendingUp,
  Sparkles,
  Play,
} from 'lucide-react';
import {
  BRAND,
  METRICS,
  CLIENTS,
  SERVICES,
  RESULT_SHOWCASE,
  METHOD_STEPS,
  DIFFERENTIATORS,
  FAQS,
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
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * target);
      setCount(start);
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
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#resultados', label: 'Resultados' },
    { href: '#quem-somos', label: 'Quem Somos' },
    { href: '#servicos', label: 'O Que Fazemos' },
    { href: '#metodo', label: 'Método' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#111111]/90 backdrop-blur-xl py-3.5 border-b border-[#FAF9F6]/10 shadow-lg shadow-black/50'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="font-display font-black text-2xl tracking-tighter gradient-text">
            PVS
          </span>
          <span className="hidden sm:inline-block text-xs uppercase tracking-[0.2em] text-slate-400 border-l border-white/15 pl-2.5">
            Agência
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7 font-medium text-sm text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-brand-purple hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-brand-purple hover:bg-brand-purple-dark text-white text-sm font-bold transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_28px_rgba(139,92,246,0.5)] flex items-center gap-2"
          >
            Solicitar Orçamento <ArrowRight size={15} />
          </a>
        </div>

        <button
          className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Abrir menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="absolute top-full left-0 w-full bg-[#090910]/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-medium text-slate-200 hover:text-brand-purple-light transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="btn-primary mt-2 text-center"
            >
              Solicitar Orçamento <ArrowRight size={16} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-grid">
    <div className="purple-glow -top-24 -right-24 opacity-60" />
    <div className="purple-glow -bottom-24 -left-24 opacity-35" />

    <div className="container mx-auto px-6 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-brand-purple/10 border border-brand-purple/30 text-brand-purple-light text-xs font-bold mb-6 tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Agência de Marketing &amp; Performance
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] leading-[1.08] mb-6">
              Transformamos sua empresa em uma{' '}
              <span className="gradient-text">marca que gera resultados.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-400 mb-9 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Mais de <strong className="text-white">10 milhões de visualizações</strong> geradas
              com estratégia, captação profissional, sites de alta conversão e tráfego pago.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Quero estruturar meu marketing <ArrowRight size={18} />
              </a>
              <a href="#resultados" className="btn-secondary">
                <Play size={16} className="text-brand-purple-light" /> Ver Resultados
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 pt-6 border-t border-white/10">
              <div>
                <p className="text-2xl sm:text-3xl font-display font-extrabold gradient-text">
                  +10M
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Visualizações</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                  +36
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Clientes ativos</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                  +267
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Projetos entregues</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-b from-brand-purple/20 via-[#0d0d16] to-[#050508] shadow-2xl shadow-brand-purple/20 p-4 sm:p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(139,92,246,0.22),transparent_65%)] pointer-events-none" />
              <img
                src="/pvs-boneco-hero.png"
                alt="Agência PVS - Estratégia Digital"
                className="w-full h-auto max-h-[460px] object-contain mx-auto relative z-10 drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]"
              />
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-2 sm:-right-6 glass-card px-4 py-3 shadow-xl border-emerald-400/30 bg-[#0b0b14]/90 z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                    Alcance Comprovado
                  </p>
                  <p className="text-base font-display font-extrabold text-white">+10M Views</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="absolute -bottom-4 -left-2 sm:-left-6 glass-card px-4 py-3 shadow-xl border-brand-purple/30 bg-[#0b0b14]/90 z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-brand-purple/20 rounded-xl flex items-center justify-center text-brand-purple-light">
                  <Instagram size={18} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                    Instagram Oficial
                  </p>
                  <p className="text-sm font-bold text-white">{BRAND.instagramHandle}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

const ClientsMarquee = () => (
  <section className="py-10 border-y border-white/10 bg-white/[0.015] overflow-hidden">
    <div className="container mx-auto px-6 mb-5 text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-500 font-semibold">
        Empresas que confiam na Agência PVS
      </p>
    </div>
    <div className="flex overflow-hidden">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="flex gap-12 md:gap-20 items-center whitespace-nowrap px-6"
      >
        {[...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, idx) => (
          <div
            key={`${client.name}-${idx}`}
            className="h-20 w-28 flex items-center justify-center flex-shrink-0 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300"
          >
            <img
              src={client.logo}
              alt={client.name}
              className="max-h-full max-w-full object-contain rounded-lg"
            />
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

const SectionHeading = ({
  badge,
  title,
  subtitle,
  centered = true,
}: {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}) => (
  <div className={`mb-14 ${centered ? 'text-center mx-auto max-w-3xl' : ''}`}>
    {badge && (
      <span className="inline-flex items-center gap-1.5 py-1 px-3.5 rounded-full bg-brand-purple/10 border border-brand-purple/25 text-brand-purple-light text-xs font-bold uppercase tracking-widest mb-4">
        <Sparkles size={13} /> {badge}
      </span>
    )}
    <h2 className="text-3xl md:text-5xl mb-4 leading-tight">{title}</h2>
    {subtitle && <p className="text-base md:text-lg text-slate-400 leading-relaxed">{subtitle}</p>}
  </div>
);

const ResultsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? RESULT_SHOWCASE.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === RESULT_SHOWCASE.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="resultados" className="py-24 relative overflow-hidden">
      <div className="purple-glow top-10 left-1/2 -translate-x-1/2 opacity-30" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          badge="Resultados Reais"
          title="Números que comprovam nossa entrega"
          subtitle="Não trabalhamos com métricas de vaidade. Unimos conteúdo estratégico, captação de alto nível e tráfego pago para gerar atenção e vendas."
        />

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {METRICS.map((metric, i) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card glass-card-hover p-8 text-center relative overflow-hidden group"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-purple/15 border border-brand-purple/25 flex items-center justify-center text-brand-purple-light mx-auto mb-5 group-hover:scale-110 transition-transform">
                <metric.icon size={24} />
              </div>
              <div
                className={`text-5xl md:text-6xl font-display font-black bg-gradient-to-r ${metric.accent} bg-clip-text text-transparent mb-2`}
              >
                <AnimatedNumber
                  target={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </div>
              <h3 className="text-xl mb-2">{metric.label}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{metric.sublabel}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive 3D Coverflow Showcase */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl mb-2">Ecossistema em Ação</h3>
            <p className="text-sm text-slate-400">
              Navegue pelos pilares que geram alcance, autoridade e clientes todos os dias
            </p>
          </div>

          <div className="relative h-[380px] sm:h-[420px] flex items-center justify-center select-none">
            {RESULT_SHOWCASE.map((item, idx) => {
              const total = RESULT_SHOWCASE.length;
              let offset = idx - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);
              const translateX = offset * 210;
              const scale = isCenter ? 1 : absOffset === 1 ? 0.8 : 0.65;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.55 : 0.2;
              const zIndex = isCenter ? 30 : absOffset === 1 ? 20 : 10;
              const blur = isCenter ? 'blur(0px)' : 'blur(2px)';

              return (
                <motion.div
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  animate={{
                    x: translateX,
                    scale,
                    opacity,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  style={{ zIndex, filter: blur }}
                  className={`absolute w-[280px] sm:w-[340px] rounded-3xl overflow-hidden border cursor-pointer bg-[#0b0b14] shadow-2xl ${
                    isCenter
                      ? 'border-brand-purple shadow-[0_0_40px_rgba(139,92,246,0.3)]'
                      : 'border-white/10'
                  }`}
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b14] via-black/20 to-transparent" />
                    <span className="absolute top-3 left-3 py-1 px-3 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-bold text-brand-purple-light">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-2xl font-display font-extrabold gradient-text mb-1">
                      {item.metric}
                    </p>
                    <h4 className="text-lg font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.submetric}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={handlePrev}
              className="w-11 h-11 rounded-full bg-white/5 border border-white/15 hover:border-brand-purple hover:bg-brand-purple/20 flex items-center justify-center text-white transition-all cursor-pointer"
              aria-label="Anterior"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {RESULT_SHOWCASE.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-8 bg-brand-purple' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="w-11 h-11 rounded-full bg-white/5 border border-white/15 hover:border-brand-purple hover:bg-brand-purple/20 flex items-center justify-center text-white transition-all cursor-pointer"
              aria-label="Próximo"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => (
  <section id="quem-somos" className="py-24 bg-zinc-950/60 border-y border-white/5 relative overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-center gap-14">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 w-full max-w-md"
        >
          <div className="relative rounded-3xl overflow-hidden border border-brand-purple/30 bg-gradient-to-b from-brand-purple/15 to-[#090910] p-4 shadow-2xl shadow-brand-purple/15">
            <img
              src="/pvs-boneco-sobre.png"
              alt="Quem Somos - Agência PVS"
              className="w-full h-auto rounded-2xl object-cover"
            />
            <div className="mt-4 p-4 rounded-2xl bg-black/60 border border-white/10 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                  Base Operacional
                </p>
                <p className="text-sm font-bold text-white">{BRAND.location}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold border border-emerald-500/25">
                Atendimento Presencial &amp; Online
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1"
        >
          <SectionHeading
            centered={false}
            badge="Quem Somos"
            title="Um parceiro estratégico para empresas que querem crescer de verdade"
            subtitle="A Agência PVS nasceu para resolver um problema comum: empresas boas que não são vistas no digital — ou que postam sem estratégia e acabam vendo marketing como custo."
          />

          <p className="text-slate-300 leading-relaxed mb-8">
            Cuidamos de todo o ecossistema da sua marca: da captação presencial de foto, vídeo e
            drone à criação de roteiros, gestão de Instagram, desenvolvimento de sites profissionais e
            campanhas de tráfego pago no Meta e Google Ads.
          </p>

          <div className="grid sm:grid-cols-2 gap-3.5 mb-9">
            {DIFFERENTIATORS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10"
              >
                <CheckCircle2 className="text-brand-purple-light flex-shrink-0" size={18} />
                <span className="text-sm font-medium text-slate-200">{item}</span>
              </div>
            ))}
          </div>

          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex"
          >
            Quero um time cuidando do meu marketing <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

const ServicesSection = () => {
  const [selectedId, setSelectedId] = useState(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === selectedId) || SERVICES[0];

  return (
    <section id="servicos" className="py-24 relative">
      <div className="purple-glow bottom-0 right-0 opacity-30" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          badge="O Que Fazemos"
          title="Tudo que sua empresa precisa em um único ecossistema"
          subtitle="Selecione cada serviço abaixo para explorar como estruturamos sua presença digital do zero à escala."
        />

        {/* Quick Select Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-10">
          {SERVICES.map((service) => {
            const isSelected = service.id === selectedId;
            return (
              <button
                key={service.id}
                onClick={() => setSelectedId(service.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                  isSelected
                    ? 'bg-brand-purple/15 border-brand-purple shadow-[0_0_24px_rgba(139,92,246,0.2)]'
                    : 'bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.05]'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${service.bg} ${service.color}`}
                >
                  <service.icon size={22} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                    {service.badge}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white">{service.shortTitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
            className="glass-card p-6 sm:p-10 border-brand-purple/25"
          >
            <div className="flex flex-col lg:flex-row items-center gap-10">
              <div className="flex-1">
                <span className="inline-block py-1 px-3 rounded-full bg-brand-purple/15 text-brand-purple-light text-xs font-bold uppercase tracking-wider mb-4">
                  {activeService.badge}
                </span>
                <h3 className="text-2xl sm:text-4xl mb-4">{activeService.title}</h3>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
                  {activeService.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-slate-200 text-sm sm:text-base">
                      <CheckCircle2 className="text-emerald-400 flex-shrink-0" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex"
                >
                  {activeService.cta} <ArrowRight size={18} />
                </a>
              </div>

              <div className="flex-1 w-full">
                <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    className="w-full aspect-video object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

const MethodAndProblemSection = () => (
  <section id="metodo" className="py-24 bg-zinc-950/70 border-y border-white/5">
    <div className="container mx-auto px-6">
      {/* Problem vs Growth Graph */}
      <div className="flex flex-col lg:flex-row gap-14 items-center mb-24">
        <div className="flex-1">
          <SectionHeading
            centered={false}
            badge="Diagnóstico"
            title="O problema não é falta de marketing, é falta de estrutura"
            subtitle="Sem um sistema conectado, a empresa posta sem constância, não aparece no Google e depende apenas de indicações."
          />
          <ul className="space-y-3.5 mb-8">
            {[
              'Posta sem estratégia ou roteiro comercial',
              'Não tem identidade visual que passe autoridade',
              'Não aparece quando o cliente pesquisa no Google',
              'Depende de indicações e não gera demanda previsível',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-slate-300">
                <X className="text-red-400 flex-shrink-0" size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            Quero organizar meu marketing <ArrowRight size={16} />
          </a>
        </div>

        <div className="flex-1 w-full">
          <div className="glass-card p-8 border-brand-purple/25">
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-bold text-white">Previsibilidade de Crescimento</span>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-semibold">
                + Retorno Composto
              </span>
            </div>

            <div className="mb-6 flex justify-between items-end h-48 w-full relative">
              <div className="absolute inset-0 flex flex-col justify-between opacity-10">
                <div className="border-t border-white w-full" />
                <div className="border-t border-white w-full" />
                <div className="border-t border-white w-full" />
                <div className="border-t border-white w-full" />
              </div>

              <svg viewBox="0 0 200 100" className="w-full h-full overflow-visible">
                <path
                  d="M0 85 L20 88 L40 82 L60 85 L80 78 L100 90 L120 82 L140 88 L160 80 L180 85 L200 88"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="4"
                />
                <motion.path
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 1.8, ease: 'easeOut' }}
                  d="M0 85 Q 50 85, 100 58 T 200 10"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <motion.circle
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.6 }}
                  cx="200"
                  cy="10"
                  r="4.5"
                  fill="#d946ef"
                />
              </svg>
            </div>

            <div className="flex justify-between text-xs text-slate-400 font-semibold">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Sem Estrutura
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-purple" /> Crescimento com PVS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Step Method */}
      <SectionHeading
        badge="Nosso Método"
        title="Você não precisa fazer tudo de uma vez, mas precisa começar certo"
        subtitle="Evoluímos etapa por etapa respeitando o momento do seu negócio."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {METHOD_STEPS.map((step, i) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card glass-card-hover p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-purple/15 border border-brand-purple/40 flex items-center justify-center text-brand-purple-light font-display font-black text-lg">
                  {step.step}
                </div>
                <step.icon size={22} className="text-slate-500" />
              </div>
              <h3 className="text-xl mb-3">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">{step.description}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {step.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass-card px-6 border-white/10 hover:border-brand-purple/30 transition-colors">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex justify-between items-center text-left gap-4 cursor-pointer"
      >
        <span className="text-base sm:text-lg font-semibold text-white">{question}</span>
        <ChevronDown
          size={20}
          className={`text-brand-purple-light flex-shrink-0 transition-transform duration-300 ${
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
            <p className="pb-5 text-sm sm:text-base text-slate-400 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQSection = () => (
  <section id="faq" className="py-24">
    <div className="container mx-auto px-6 max-w-4xl">
      <SectionHeading
        badge="Dúvidas"
        title="Perguntas Frequentes"
        subtitle="Tudo o que você precisa saber antes de começar com a Agência PVS."
      />
      <div className="space-y-4">
        {FAQS.map((faq) => (
          <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="py-24 relative overflow-hidden">
    <div className="purple-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-45" />
    <div className="container mx-auto px-6 relative z-10">
      <div className="glass-card border-brand-purple/30 p-10 sm:p-16 text-center max-w-4xl mx-auto">
        <span className="inline-block py-1 px-4 rounded-full bg-brand-purple/15 text-brand-purple-light text-xs font-bold uppercase tracking-widest mb-5">
          Próximo Passo
        </span>
        <h2 className="text-3xl sm:text-5xl mb-5 leading-tight">
          Pronto para levar sua empresa para o próximo nível?
        </h2>
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-9">
          Conte como os clientes chegam até você hoje e receba um plano sob medida para estruturar
          seu marketing e gerar mais vendas.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base sm:text-lg px-9 py-4"
          >
            Falar com a equipe no WhatsApp <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-black/90 pt-16 pb-10 border-t border-white/10">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-10 mb-14">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="font-display font-black text-2xl tracking-tighter gradient-text">
              PVS
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Marketing Estratégico
            </span>
          </div>
          <p className="text-slate-400 max-w-sm mb-6 text-sm leading-relaxed">
            Transformamos a presença digital da sua empresa em um sistema de autoridade, alcance e
            geração de oportunidades.
          </p>
          <div className="flex gap-3">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-purple hover:border-brand-purple transition-all"
              aria-label="Instagram Agência PVS"
            >
              <Instagram size={18} />
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-purple hover:border-brand-purple transition-all"
              aria-label="Email Agência PVS"
            >
              <Mail size={18} />
            </a>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-emerald-500 hover:border-emerald-500 transition-all"
              aria-label="WhatsApp Agência PVS"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-base font-bold mb-5">Navegação</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li>
              <a href="#resultados" className="hover:text-white transition-colors">
                Resultados Reais
              </a>
            </li>
            <li>
              <a href="#quem-somos" className="hover:text-white transition-colors">
                Quem Somos
              </a>
            </li>
            <li>
              <a href="#servicos" className="hover:text-white transition-colors">
                O Que Fazemos
              </a>
            </li>
            <li>
              <a href="#metodo" className="hover:text-white transition-colors">
                Nosso Método
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-base font-bold mb-5">Contato</h4>
          <ul className="space-y-3.5 text-sm text-slate-400">
            <li className="flex items-center gap-2.5">
              <MessageCircle size={16} className="text-brand-purple-light flex-shrink-0" />
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {BRAND.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Instagram size={16} className="text-brand-purple-light flex-shrink-0" />
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {BRAND.instagramHandle}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-brand-purple-light flex-shrink-0" />
              <a
                href={`mailto:${BRAND.email}`}
                className="hover:text-white transition-colors break-all"
              >
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin size={16} className="text-brand-purple-light flex-shrink-0" />
              <span>{BRAND.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-white/5 text-center text-slate-500 text-xs">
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
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.92 }}
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-[#5ff034] to-[#25d366] text-white rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] flex items-center justify-center hover:shadow-[0_8px_28px_rgba(37,211,102,0.65)] transition-all"
    aria-label="Falar no WhatsApp"
  >
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  </motion.a>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#111111] text-[#FAF9F6]/90">
      <Navbar />
      <Hero />
      <ClientsMarquee />
      <ResultsSection />
      <AboutSection />
      <ServicesSection />
      <MethodAndProblemSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
