import React, { useEffect, useState, useRef } from 'react';
import {
  ArrowRight, Instagram, MapPin, Phone, Menu, X,
  Star, Heart, Leaf, Brain, Zap, ChevronDown, ChevronUp
} from 'lucide-react';
import './index.css';

/* ───────── Intersection Observer Hook ───────── */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((el) =>
      observer.observe(el)
    );
    return () => observer.disconnect();
  }, []);
}

/* ───────── Global Constants ───────── */
const WHATSAPP_LINK =
  'https://wa.me/553196054855?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta%20na%20Cl%C3%ADnica%20Cintia%20Aguiar!';
const INSTAGRAM_LINK = 'https://www.instagram.com/clinicacintiaaguiar';

/* ───────── Navbar ───────── */
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#sobre', label: 'Sobre' },
    { href: '#servicos', label: 'Especialidades' },
    { href: '#avaliacoes', label: 'Avaliações' },
    { href: '#contato', label: 'Contato' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md border-b border-teal/10 py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/fotos/Logomarca_Cintia.png"
            alt="Clínica Cintia Aguiar"
            className="h-12 w-12 object-contain rounded-lg"
          />
          <div className="hidden sm:block">
            <p className="font-serif text-teal text-lg font-semibold leading-tight">Cintia Aguiar</p>
            <p className="text-[9px] uppercase tracking-[0.2em] text-teal/60 font-semibold">
              Nutrição &amp; Saúde
            </p>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-[11px] font-semibold uppercase tracking-widest text-charcoal/70 hover:text-teal transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="text-[11px] uppercase tracking-widest font-semibold text-cream bg-teal px-6 py-2.5 rounded-full hover:bg-teal-dark transition-all hover:scale-[1.02] shadow-lg shadow-teal/20"
          >
            Agendar Consulta
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-teal" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-cream border-b border-teal/10 flex flex-col items-center py-6 gap-6 transition-all duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible h-0 py-0 overflow-hidden'
        }`}
      >
        {navLinks.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            onClick={() => setIsOpen(false)}
            className="text-xs uppercase tracking-widest font-semibold text-charcoal/70"
          >
            {label}
          </a>
        ))}
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="text-xs uppercase tracking-widest font-semibold text-cream bg-teal px-8 py-3 rounded-full mt-2"
        >
          Agendar Consulta
        </a>
      </div>
    </nav>
  );
}

/* ───────── Hero ───────── */
function Hero() {
  return (
    <section
      id="inicio"
      className="pt-28 pb-16 md:pt-36 md:pb-28 px-6 md:px-12 min-h-screen flex items-center overflow-hidden relative"
      style={{
        background: 'linear-gradient(135deg, #FAF8F5 0%, #F4EDE8 45%, #EDE0DA 100%)',
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #E8A8A6 0%, transparent 70%)',
          transform: 'translate(30%, -20%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #3A5A54 0%, transparent 70%)',
          transform: 'translate(-20%, 20%)',
        }}
      />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 w-full relative z-10">

        {/* Text */}
        <div className="flex-1 reveal-left order-2 lg:order-1 text-center lg:text-left flex flex-col items-center lg:items-start">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 border border-teal/15 px-4 py-2 rounded-full mb-6 backdrop-blur-sm shadow-sm">
            <Heart className="w-3.5 h-3.5 text-blush-dark" />
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-teal font-semibold">
              Nutricionista · Estética · Fisioterapia · Psicologia
            </span>
          </div>

          <h1 className="font-serif text-[2.6rem] leading-[1.1] md:text-6xl lg:text-[4.5rem] text-charcoal mb-6">
            Cuidado integral para{' '}
            <i className="text-teal">sua saúde</i>{' '}
            e{' '}
            <i className="text-blush-dark">bem-estar.</i>
          </h1>

          <p className="text-charcoal/65 text-base md:text-lg font-light mb-10 max-w-[340px] lg:max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Na Clínica Cintia Aguiar você encontra uma equipe especializada pronta para transformar
            sua saúde de dentro para fora, com acolhimento, ciência e resultados reais.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-teal text-cream px-8 py-4 rounded-full uppercase text-[10px] md:text-xs tracking-widest font-semibold hover:bg-teal-dark hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-teal/25"
            >
              Agendar minha Consulta
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 border border-teal/25 text-teal px-8 py-4 rounded-full uppercase text-[10px] md:text-xs tracking-widest font-semibold hover:bg-teal/5 transition-all duration-300"
            >
              Ver Especialidades
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 flex gap-8 border-t border-teal/10 pt-8">
            {[
              { value: '4', label: 'Especialidades' },
              { value: '500+', label: 'Pacientes Atendidos' },
              { value: '5★', label: 'Avaliação Google' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="font-serif text-2xl md:text-3xl text-teal leading-none mb-1">{value}</p>
                <p className="text-[9px] uppercase tracking-[0.15em] text-charcoal/50 font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="flex-1 order-1 lg:order-2 w-full max-w-[280px] md:max-w-[340px] lg:max-w-[420px] reveal-right mx-auto relative">
          {/* Decorative ring */}
          <div
            className="absolute inset-0 rounded-t-full rounded-b-3xl scale-[1.06] -rotate-2 -z-10"
            style={{ background: 'linear-gradient(135deg, #E8A8A6 0%, #3A5A54 100%)' }}
          />
          <div
            className="absolute inset-0 rounded-t-full rounded-b-3xl scale-[1.02] rotate-1 -z-10 opacity-40"
            style={{ background: '#F5D5D4' }}
          />

          <div className="relative w-full aspect-[4/5] rounded-t-full rounded-b-2xl overflow-hidden shadow-2xl shadow-teal/15 border-[5px] border-cream">
            <img
              src="/fotos/cintia_aguiar.png"
              alt="Cintia Aguiar – Clínica Nutrição e Saúde"
              className="w-full h-full object-cover object-[center_10%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-teal/20 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Floating badge */}
          <div className="absolute bottom-8 -left-6 lg:-left-10 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 z-20">
            <div className="w-9 h-9 bg-teal rounded-full flex items-center justify-center shrink-0">
              <Star className="w-4 h-4 text-blush fill-blush" strokeWidth={1.5} />
            </div>
            <div className="text-left">
              <p className="text-[9px] font-bold text-charcoal leading-tight uppercase tracking-wider">Equipe</p>
              <p className="text-[9px] font-bold text-charcoal leading-tight uppercase tracking-wider">Especializada</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── About / Cintia ───────── */
function About() {
  return (
    <section id="sobre" className="py-24 md:py-32 px-6 md:px-12 overflow-hidden" style={{ background: '#F4EDE8' }}>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

        {/* Logo card */}
        <div className="flex-1 w-full max-w-sm lg:max-w-md mx-auto lg:mx-0 reveal-left">
          <div className="relative aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-cream-warm flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #3A5A54 0%, #2B4440 100%)' }}
          >
            <img
              src="/fotos/Logomarca_Cintia.png"
              alt="Logomarca Clínica Cintia Aguiar"
              className="w-3/4 h-3/4 object-contain"
            />
          </div>
        </div>

        {/* Text */}
        <div className="flex-1 reveal-right text-center lg:text-left">
          <p className="text-xs uppercase tracking-[0.22em] mb-4 text-blush-dark font-semibold">Nossa Missão</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mb-8 leading-tight">
            <i className="text-teal">Saúde completa,</i>
            <br />cuidado humano.
          </h2>

          <div className="space-y-5 text-charcoal/70 text-base md:text-lg font-light leading-relaxed">
            <p>
              A <strong className="font-semibold text-teal">Clínica Cintia Aguiar</strong> nasceu do propósito de oferecer um atendimento
              multidisciplinar de excelência, onde cada paciente é visto em sua totalidade — corpo, mente e emoções.
            </p>
            <p>
              Com uma equipe de profissionais altamente capacitados em Nutrição, Estética, Fisioterapia e Psicologia,
              entregamos resultados reais em um ambiente acolhedor, moderno e humanizado.
            </p>
            <p>
              Aqui, você não encontra apenas um tratamento — você encontra um parceiro de saúde para a vida toda.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-teal/10 grid grid-cols-2 gap-6 text-left">
            {[
              { val: '4', desc: 'Especialidades sob um mesmo teto' },
              { val: '100%', desc: 'Foco no seu resultado e bem-estar' },
            ].map(({ val, desc }) => (
              <div key={val}>
                <p className="font-serif text-4xl text-teal leading-none mb-2">{val}</p>
                <p className="text-[10px] uppercase tracking-[0.12em] text-charcoal/55 font-semibold leading-snug">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Services – 4 Specialties ───────── */
const SPECIALTIES = [
  {
    id: 'nutricao',
    color: '#3A5A54',
    colorLight: '#EDF4F2',
    icon: Leaf,
    title: 'Nutricionista',
    subtitle: 'Alimentação que transforma',
    image: '/fotos/Nutri.png',
    description:
      'Planos alimentares personalizados para emagrecimento, hipertrofia, saúde metabólica e qualidade de vida. Nossa nutricionista une ciência e praticidade para resultados duradouros, sem dietas extremas.',
    topics: [
      'Emagrecimento saudável',
      'Reeducação alimentar',
      'Nutrição esportiva',
      'Saúde metabólica',
    ],
  },
  {
    id: 'estetica',
    color: '#C8807D',
    colorLight: '#FDF0EF',
    icon: Star,
    title: 'Estética',
    subtitle: 'Beleza com resultado científico',
    image: '/fotos/estetica.png',
    description:
      'Tratamentos estéticos modernos e seguros para remodelação corporal, drenagem linfática, cuidados faciais e outros procedimentos que realçam sua beleza natural com eficácia comprovada.',
    topics: [
      'Drenagem linfática',
      'Modelagem corporal',
      'Tratamentos faciais',
      'Detox corporal',
    ],
  },
  {
    id: 'fisioterapia',
    color: '#4E7A72',
    colorLight: '#EDF5F3',
    icon: Zap,
    title: 'Fisioterapia',
    subtitle: 'Movimento, força e recuperação',
    image: '/fotos/fisioterapia.png',
    description:
      'Reabilitação de lesões, alívio de dores crônicas e melhora da mobilidade com técnicas de fisioterapia clínica e manual. Nossa equipe devolve qualidade de vida com eficiência e cuidado.',
    topics: [
      'Reabilitação pós-lesão',
      'Alívio de dores crônicas',
      'Fisioterapia ortopédica',
      'Pilates terapêutico',
    ],
  },
  {
    id: 'psicologia',
    color: '#3A5A54',
    colorLight: '#EDF4F2',
    icon: Brain,
    title: 'Psicólogo',
    subtitle: 'Saúde mental que liberta',
    image: '/fotos/psicologo.png',
    description:
      'Acompanhamento psicológico para ansiedade, depressão, estresse, autoestima e desenvolvimento emocional. Um espaço seguro e acolhedor para sua saúde mental florescer.',
    topics: [
      'Ansiedade e depressão',
      'Autoestima e autoconhecimento',
      'Gestão emocional',
      'Desenvolvimento pessoal',
    ],
  },
];

function ServiceCard({ specialty, index }) {
  const IconComponent = specialty.icon;
  const isEven = index % 2 === 0;

  return (
    <div
      id={specialty.id}
      className={`py-20 md:py-28 px-6 md:px-12 overflow-hidden ${isEven ? '' : ''}`}
      style={{ background: isEven ? '#FAF8F5' : specialty.colorLight }}
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-14 lg:gap-20 items-center">

        {/* Image (alternates side) */}
        <div
          className={`flex-1 w-full max-w-sm lg:max-w-md mx-auto service-card ${
            isEven ? 'lg:order-1 reveal-left' : 'lg:order-2 reveal-right'
          }`}
        >
          <div
            className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-[6px]"
            style={{ borderColor: `${specialty.color}20` }}
          >
            <img
              src={specialty.image}
              alt={specialty.title}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `linear-gradient(to top, ${specialty.color}40 0%, transparent 60%)`,
              }}
            />
            {/* Tag on image */}
            <div
              className="absolute bottom-5 left-5 right-5 text-center py-2 px-4 rounded-xl backdrop-blur-md"
              style={{ background: `${specialty.color}CC` }}
            >
              <p className="text-cream text-xs font-semibold uppercase tracking-widest">{specialty.subtitle}</p>
            </div>
          </div>
        </div>

        {/* Text */}
        <div
          className={`flex-1 text-center lg:text-left ${
            isEven ? 'lg:order-2 reveal-right' : 'lg:order-1 reveal-left'
          }`}
        >
          {/* Icon pill */}
          <div
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full mb-6"
            style={{ background: specialty.colorLight, border: `1px solid ${specialty.color}30` }}
          >
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ background: specialty.color }}
            >
              <IconComponent className="w-3.5 h-3.5 text-white" />
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.18em] font-bold"
              style={{ color: specialty.color }}
            >
              {specialty.title}
            </span>
          </div>

          <h2
            className="font-serif text-4xl md:text-5xl lg:text-[3.2rem] leading-tight mb-6 text-charcoal"
          >
            <i style={{ color: specialty.color }}>{specialty.title}</i>
            <br />
            <span className="text-charcoal">na Clínica Cintia Aguiar</span>
          </h2>

          <p className="text-charcoal/65 text-base md:text-lg font-light leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
            {specialty.description}
          </p>

          {/* Topics */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 text-left max-w-lg mx-auto lg:mx-0">
            {specialty.topics.map((topic) => (
              <li key={topic} className="flex items-center gap-3">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold"
                  style={{ background: specialty.color }}
                >
                  ✓
                </span>
                <span className="text-sm text-charcoal/70 font-medium">{topic}</span>
              </li>
            ))}
          </ul>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 text-cream px-8 py-4 rounded-full uppercase text-[10px] md:text-xs tracking-widest font-semibold hover:scale-[1.02] transition-all duration-300 shadow-xl"
            style={{ background: specialty.color, boxShadow: `0 10px 30px ${specialty.color}35` }}
          >
            Agendar em {specialty.title}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="servicos">
      {/* Section header */}
      <div
        className="py-20 px-6 md:px-12 text-center"
        style={{ background: 'linear-gradient(135deg, #3A5A54 0%, #2B4440 100%)' }}
      >
        <div className="max-w-3xl mx-auto reveal-up">
          <p className="text-xs uppercase tracking-[0.25em] mb-4 text-blush font-semibold">
            Especialidades
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-cream leading-tight mb-6">
            Cuidado completo,<br />
            <i className="text-blush">em um só lugar.</i>
          </h2>
          <p className="text-cream/60 text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Quatro pilares da saúde integrados sob o mesmo teto, com profissionais dedicados
            ao seu bem-estar e resultados que falam por si.
          </p>

          {/* Specialty pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {SPECIALTIES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-semibold transition-all hover:scale-105"
                style={{
                  background: `${s.color}30`,
                  color: '#FAF8F5',
                  border: `1px solid ${s.color}60`,
                }}
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 4 specialty sections */}
      {SPECIALTIES.map((specialty, i) => (
        <ServiceCard key={specialty.id} specialty={specialty} index={i} />
      ))}
    </section>
  );
}

/* ───────── Testimonials ───────── */
const TESTIMONIALS = [
  {
    name: 'Fernanda R.',
    specialty: 'Nutrição',
    text: 'Em 3 meses com a nutricionista da Clínica Cintia Aguiar perdi 9kg de forma saudável e aprendi a me relacionar melhor com a comida. Equipe incrível!',
  },
  {
    name: 'Márcia S.',
    specialty: 'Estética',
    text: 'Fiz drenagem linfática e tratamento de remodelação corporal. Os resultados superaram minhas expectativas! Ambiente aconchegante e profissionais atenciosos.',
  },
  {
    name: 'Roberto L.',
    specialty: 'Fisioterapia',
    text: 'Após uma lesão no joelho fiquei com medo de nunca mais correr. A fisioterapeuta me devolveu o movimento e a confiança. Em 2 meses já estava treinando de novo!',
  },
  {
    name: 'Ana Beatriz M.',
    specialty: 'Psicologia',
    text: 'O acompanhamento psicológico mudou minha vida. Me sinto mais leve, mais consciente e capaz de lidar com todas as situações do dia a dia com muito mais equilíbrio.',
  },
  {
    name: 'Juliana C.',
    specialty: 'Nutrição',
    text: 'Consulta super humanizada e personalizada. A nutricionista entende minha rotina corrida e montou um plano que realmente consigo seguir. Recomendo 100%!',
  },
  {
    name: 'Carlos H.',
    specialty: 'Fisioterapia',
    text: 'Tratei minha lombalgia crônica aqui. Depois de anos sofrendo com dores nas costas, a equipe de fisioterapia resolveu em poucas sessões. Gratidão!',
  },
];

function Testimonials() {
  return (
    <section id="avaliacoes" className="py-24 md:py-32 px-6 md:px-12 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #FAF8F5 0%, #F4EDE8 100%)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-up">
          <p className="text-xs uppercase tracking-[0.22em] mb-4 text-blush-dark font-semibold">Avaliações Reais</p>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-4">
            O que dizem nossos <i className="text-teal">pacientes</i>
          </h2>
          <div className="flex items-center justify-center gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-blush-dark fill-blush-dark" />
            ))}
            <span className="ml-2 text-sm text-charcoal/60 font-medium">5.0 no Google</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-teal/8 reveal-up shadow-sm hover:shadow-lg transition-all duration-300"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-blush-dark fill-blush-dark" />
                ))}
              </div>
              <p className="text-charcoal/70 font-light mb-6 text-sm italic leading-relaxed">
                "{item.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-cream text-sm font-bold" style={{ background: '#3A5A54' }}>
                  {item.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm">{item.name}</p>
                  <p className="text-[10px] uppercase tracking-widest text-teal/70 font-semibold">{item.specialty}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
const FAQ_ITEMS = [
  {
    q: 'A clínica aceita planos de saúde?',
    a: 'Atendemos de forma particular. Emitimos recibos para reembolso junto ao seu plano de saúde, dependendo das coberturas do seu convênio.',
  },
  {
    q: 'Como agendar uma consulta?',
    a: 'O agendamento é feito diretamente pelo nosso WhatsApp. Clique no botão "Agendar Consulta" e nossa equipe responderá rapidamente para escolher o melhor horário.',
  },
  {
    q: 'Posso fazer atendimento por mais de uma especialidade?',
    a: 'Sim! O nosso diferencial é justamente o atendimento multidisciplinar. Você pode combinar diversas especialidades em um mesmo local, com a equipe integrada trabalhando junta pelo seu bem-estar.',
  },
  {
    q: 'Qual é a duração das consultas?',
    a: 'As consultas de nutrição e psicologia têm duração de aproximadamente 50 minutos. As sessões de fisioterapia e estética podem variar entre 30 e 60 minutos, dependendo do procedimento.',
  },
  {
    q: 'A clínica fica em qual cidade?',
    a: 'Estamos localizados em Betim – MG. Consulte o mapa na seção de contato para ver o endereço completo e as indicações de como chegar.',
  },
];

function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section className="py-24 md:py-32 px-6 md:px-12" style={{ background: '#3A5A54' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14 reveal-up">
          <p className="text-xs uppercase tracking-[0.22em] mb-4 text-blush font-semibold">Dúvidas Frequentes</p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream leading-tight">
            Perguntas <i className="text-blush">frequentes</i>
          </h2>
        </div>

        <div className="space-y-3 reveal-up">
          {FAQ_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden border transition-all duration-300"
              style={{ borderColor: '#FFFFFF20', background: openIdx === idx ? '#2B4440' : '#FFFFFF08' }}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="text-cream font-medium text-sm md:text-base pr-4">{item.q}</span>
                {openIdx === idx ? (
                  <ChevronUp className="w-5 h-5 text-blush shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-blush shrink-0" />
                )}
              </button>
              {openIdx === idx && (
                <div className="px-6 pb-5">
                  <p className="text-cream/65 font-light text-sm md:text-base leading-relaxed">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Contact & Footer ───────── */
function LocationAndFooter() {
  return (
    <footer id="contato" className="bg-cream pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-20 mb-20 reveal-up">

        {/* Contact info */}
        <div className="flex-1">
          <p className="text-xs uppercase tracking-[0.22em] mb-4 text-blush-dark font-semibold">Fale Conosco</p>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-10 leading-tight">
            Vamos cuidar<br />da sua <i className="text-teal">saúde?</i>
          </h2>

          <div className="flex flex-col gap-7 font-light text-charcoal/70 text-base border-l-2 border-teal/20 pl-6">
            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-teal shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[10px] uppercase tracking-[0.15em] text-teal mb-1">WhatsApp / Agendamentos</p>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:text-teal transition-colors">
                  (31) 9605-4855
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Instagram className="w-5 h-5 text-teal shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[10px] uppercase tracking-[0.15em] text-teal mb-1">Instagram</p>
                <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer" className="hover:text-teal transition-colors">
                  @clinicacintiaaguiar
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-teal shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[10px] uppercase tracking-[0.15em] text-teal mb-1">Endereço</p>
                <p className="leading-relaxed">
                  Betim – MG<br />
                  <em className="text-blush-dark font-medium not-italic block mt-1">Consulte o mapa ao lado →</em>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex justify-center items-center gap-2 bg-teal text-cream px-8 py-4 rounded-full uppercase text-[10px] tracking-widest font-semibold hover:bg-teal-dark hover:scale-[1.02] transition-all shadow-lg shadow-teal/20"
              >
                Agendar via WhatsApp
              </a>
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex justify-center items-center gap-2 border-2 border-teal/20 text-teal px-8 py-4 rounded-full uppercase text-[10px] tracking-widest font-semibold hover:bg-teal/5 transition-all"
              >
                <Instagram className="w-4 h-4" /> Seguir no Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="w-full lg:w-[480px] h-[380px] lg:h-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-cream-warm hover:shadow-teal/15 transition-all duration-700">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.769!2d-44.198!3d-19.968!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zQ2zDrW5pY2EgQ2ludGlhIEFndWlhcg!5e0!3m2!1spt-BR!2sbr!4v1714088035313!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização da Clínica Cintia Aguiar"
          />
        </div>
      </div>

      {/* Footer bar */}
      <div className="max-w-7xl mx-auto border-t border-teal/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <img src="/fotos/Logomarca_Cintia.png" alt="Logo" className="h-8 w-8 object-contain rounded" />
          <p className="text-[10px] font-semibold text-charcoal/40 uppercase tracking-widest">
            © {new Date().getFullYear()} Clínica Cintia Aguiar
          </p>
        </div>
        <p className="text-[10px] font-semibold text-charcoal/40 uppercase tracking-widest">
          Nutrição · Estética · Fisioterapia · Psicologia
        </p>
      </div>
    </footer>
  );
}

/* ───────── App ───────── */
function App() {
  useReveal();
  return (
    <div className="font-sans antialiased text-charcoal overflow-x-hidden selection:bg-blush/40">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <FAQ />
      <LocationAndFooter />
    </div>
  );
}

export default App;
