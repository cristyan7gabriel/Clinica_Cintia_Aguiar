import React, { useEffect, useState } from 'react';
import { ArrowRight, Instagram, MapPin, Phone, Menu, X, Star, Activity, Scissors, Check } from 'lucide-react';
import './index.css';

/* Intersection Observer Hook for animations */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}

const WHATSAPP_LINK = "https://wa.me/5531999239653?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta%20com%20a%20Nutricionista%20Mariana%20Candida!";
const INSTAGRAM_LINK = "https://www.instagram.com/maariana.nutrii";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-cream/95 backdrop-blur-md border-b border-navy/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#inicio" className="font-serif text-2xl font-medium tracking-wide text-navy flex items-center gap-2">
          MC <span className="text-xs uppercase tracking-widest font-sans font-semibold mt-1">Mariana Cândida</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center cursor-pointer">
          <a href="#sobre" className="text-[11px] font-semibold uppercase tracking-widest text-charcoal/80 hover:text-gold transition-colors">Sobre</a>
          <a href="#atendimento" className="text-[11px] font-semibold uppercase tracking-widest text-charcoal/80 hover:text-gold transition-colors">Atendimento</a>
          <a href="#avaliacoes" className="text-[11px] font-semibold uppercase tracking-widest text-charcoal/80 hover:text-gold transition-colors">Avaliações</a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-[11px] uppercase tracking-widest font-semibold text-cream bg-navy px-6 py-2.5 rounded-full hover:bg-opacity-90 transition-all">
            Agendar Consulta
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button className="md:hidden text-navy" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Content */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-cream border-b border-navy/10 flex flex-col items-center py-6 gap-6 transition-all duration-300 ${isOpen ? 'opacity-100 visible h-auto' : 'opacity-0 invisible h-0 py-0 overflow-hidden'}`}>
        <a href="#sobre" onClick={() => setIsOpen(false)} className="text-xs uppercase tracking-widest font-semibold text-charcoal/80">Sobre</a>
        <a href="#atendimento" onClick={() => setIsOpen(false)} className="text-xs uppercase tracking-widest font-semibold text-charcoal/80">Atendimento</a>
        <a href="#avaliacoes" onClick={() => setIsOpen(false)} className="text-xs uppercase tracking-widest font-semibold text-charcoal/80">Avaliações</a>
        <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-widest font-semibold text-cream bg-navy px-8 py-3 rounded-full mt-2">
          Agendar Consulta
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="inicio" className="pt-28 pb-20 md:pt-40 md:pb-32 px-6 md:px-12 min-h-screen flex items-center bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 w-full relative z-10">
        
        {/* Text */}
        <div className="flex-1 reveal-left order-2 lg:order-1 text-center lg:text-left mt-10 lg:mt-0 flex flex-col items-center lg:items-start relative z-20">
          
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 bg-[#f5f1e6] border border-navy/10 px-4 py-2 rounded-full mb-6">
             <Activity className="w-3.5 h-3.5 text-navy" />
             <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-navy font-semibold">Nutrição Esportiva • 2x Top 1</span>
          </div>

          <h1 className="font-serif text-[2.8rem] leading-[1.05] md:text-7xl lg:text-[5rem] text-charcoal mb-8">
            Transforme seu corpo de forma <i className="text-navy block lg:inline">estratégica</i> e<br className="hidden lg:block"/> eficiente.
          </h1>
          <p className="text-charcoal/75 text-base md:text-xl font-light mb-10 max-w-[320px] lg:max-w-lg mx-auto lg:mx-0 leading-relaxed text-center lg:text-left">
            Te ajudo a alcançar sua melhor versão com foco em emagrecimento, reeducação alimentar e performance esportiva, sem dietas extremas.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-navy text-cream px-8 py-4 rounded-full uppercase text-[10px] md:text-xs tracking-widest font-semibold hover:bg-navy-dark hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-navy/20">
            Agendar minha Consulta
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Image Card */}
        <div className="hidden md:block flex-1 order-1 lg:order-2 w-[60%] md:w-[85%] sm:w-full max-w-[240px] md:max-w-[320px] lg:max-w-md reveal-right relative mt-6 lg:mt-0 mx-auto">
          
          {/* Background Shape */}
          <div className="absolute inset-0 bg-[#f5f1e6] rounded-t-full rounded-b-3xl -rotate-3 scale-[1.05] -z-10 transition-transform hover:rotate-0" />
          
          <div className="relative w-full aspect-[4/5] object-cover rounded-t-full rounded-b-2xl overflow-hidden shadow-2xl shadow-navy/10 border-[6px] border-cream">
            <img src="/fotos/mari1.png" alt="Mariana Cândida Nutricionista" className="w-full h-full object-cover object-[center_10%]" />
          </div>

          {/* Badge Top Left */}
          <div className="absolute top-10 -left-6 lg:-left-12 bg-white/95 backdrop-blur-md px-3 py-2.5 lg:px-4 lg:py-3 rounded-2xl shadow-xl flex items-center gap-2 lg:gap-3 z-20">
            <Star className="w-4 h-4 lg:w-5 lg:h-5 text-gold fill-gold" strokeWidth={1} />
            <div className="text-left">
              <p className="text-[8px] lg:text-[9px] font-bold text-charcoal leading-tight uppercase tracking-wider">Acompanhamento</p>
              <p className="text-[8px] lg:text-[9px] font-bold text-charcoal leading-tight uppercase tracking-wider">Personalizado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-[#f5f1e6] px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        <div className="flex-1 w-full max-w-md lg:max-w-full reveal-left">
          <div className="relative aspect-[3/4] max-w-[400px] mx-auto lg:mr-auto rounded-[2.5rem] overflow-hidden border-8 border-cream shadow-xl">
            <img src="/fotos/mari2.png" alt="Mariana Cândida no consultório" className="w-full h-full object-cover object-top relative z-10" />
            <div className="absolute inset-0 bg-navy/10 mix-blend-multiply z-20 pointer-events-none"></div>
          </div>
        </div>
        <div className="flex-1 reveal-right text-center lg:text-left">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mb-8 leading-tight">
            <i className="text-navy">Experiência,</i><br /> Mariana Cândida.
          </h2>
          <div className="space-y-6 text-charcoal/75 text-base md:text-lg font-light leading-relaxed">
            <p>
              Sou nutricionista com Especializada em Nutrição Esportiva, reconhecida 2x como Top 1 na região. Meu foco é promover o emagrecimento eficaz e a melhora da performance através do esporte e de uma reeducação alimentar profunda e consciente.
            </p>
            <p>
              Acredito que os resultados vem com consistência e inteligência, e não com extremismos. Desenvolvo o planejamento ideal ajustado à sua vida e seus objetivos de hipertrofia ou emagrecimento, mostrando que é possível evoluir respeitando seu corpo.
            </p>
          </div>
          <div className="mt-10 pt-8 border-t border-navy/15 grid grid-cols-2 gap-6 md:gap-4 text-left">
            <div>
              <p className="font-serif text-3xl md:text-4xl text-navy leading-none mb-2">Esportiva</p>
              <p className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-charcoal/60 font-semibold">Especialidade</p>
            </div>
            <div>
              <p className="font-serif text-3xl md:text-4xl text-gold leading-none mb-2">2x Top 1</p>
              <p className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-charcoal/60 font-semibold">Premiação Regional</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="atendimento" className="py-24 md:py-32 px-6 md:px-12 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20 reveal-up">
          <p className="text-xs md:text-sm uppercase tracking-[0.2em] mb-4 text-gold font-semibold">Os Pilares</p>
          <h2 className="font-serif text-4xl md:text-6xl text-charcoal leading-tight">Foco em Resultados</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="bg-[#f5f1e6] p-10 rounded-2xl reveal-up border border-navy/5 shadow-sm hover:shadow-xl transition-shadow" style={{ transitionDelay: '0ms' }}>
            <div className="w-12 h-12 bg-navy text-gold rounded-full flex items-center justify-center mb-6">
              <Scissors className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-medium text-navy mb-4">Emagrecimento</h3>
            <p className="text-charcoal/70 font-light leading-relaxed text-sm">
              Estratégias nutricionais eficientes que promovem a redução de gordura corporal mantendo a massa magra, sem dietas malucas ou efeito sanfona. Focado em resultados de longo prazo.
            </p>
          </div>

          <div className="bg-[#f5f1e6] p-10 rounded-2xl reveal-up border border-navy/5 shadow-sm hover:shadow-xl transition-shadow" style={{ transitionDelay: '100ms' }}>
            <div className="w-12 h-12 bg-navy text-gold rounded-full flex items-center justify-center mb-6">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-medium text-navy mb-4">Reeducação Alimentar</h3>
            <p className="text-charcoal/70 font-light leading-relaxed text-sm">
              Mude a forma como você enxerga a comida. Ganhe autonomia nas suas escolhas alimentares diárias para poder comer com prazer enquanto alcança os resultados esperados.
            </p>
          </div>

          <div className="bg-[#f5f1e6] p-10 rounded-2xl reveal-up border border-navy/5 shadow-sm hover:shadow-xl transition-shadow" style={{ transitionDelay: '200ms' }}>
            <div className="w-12 h-12 bg-navy text-gold rounded-full flex items-center justify-center mb-6">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-medium text-navy mb-4">Nutrição Esportiva</h3>
            <p className="text-charcoal/70 font-light leading-relaxed text-sm">
              Do amador ao atleta. Ajustes precisos de macronutrientes e suplementação para aumento de performance, recuperação muscular eficiente e hipertrofia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="avaliacoes" className="py-24 md:py-32 px-6 md:px-12 bg-navy text-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-up">
          <p className="text-xs md:text-sm uppercase tracking-[0.2em] mb-4 text-gold font-semibold">Transformações</p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream leading-tight">O que dizem os pacientes</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Carlos A.", text: "A Mariana mudou minha rotina de treinos. Com a nova dieta e suplementação adequada, dobrei minha carga e minha recuperação é outra." },
            { name: "Juliana T.", text: "Sempre tive dificuldade com o emagrecimento, mas o planejamento da Mari foi tão adaptado à minha rotina que nem senti que estava de 'dieta'. Perdi 8kg!" },
            { name: "Fernando M.", text: "Atendimento excepcional! Finalmente uma nutricionista focada no esporte que entende do que atleta precisa. Recomendo de olhos fechados." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white/5 p-8 rounded-xl border border-white/10 reveal-up" style={{ transitionDelay: `${idx * 100}ms` }}>
              <div className="flex gap-1 mb-4 text-gold">
                <Star className="w-4 h-4 fill-gold" /><Star className="w-4 h-4 fill-gold" /><Star className="w-4 h-4 fill-gold" /><Star className="w-4 h-4 fill-gold" /><Star className="w-4 h-4 fill-gold" />
              </div>
              <p className="text-cream/80 font-light mb-6 text-sm italic">"{item.text}"</p>
              <p className="font-medium text-cream tracking-wide">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function LocationAndFooter() {
  return (
    <footer className="bg-cream pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 mb-20 reveal-up">
        <div className="flex-1">
          <p className="text-xs uppercase tracking-[0.2em] mb-4 text-gold font-semibold">Contato</p>
          <h2 className="font-serif text-4xl md:text-6xl text-charcoal mb-10 leading-tight">Vamos começar?</h2>

          <div className="flex flex-col gap-8 font-light text-charcoal/75 text-base lg:text-lg border-l border-navy/20 pl-6">
            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-navy shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-xs uppercase tracking-[0.15em] text-navy mb-1">Agendamentos / WhatsApp</p>
                <p>(31) 99923-9653</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-navy shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-xs uppercase tracking-[0.15em] text-navy mb-1">Consultório</p>
                <p className="leading-relaxed">
                  R. Ericeira, 870 - Jardim Alterosa<br />
                  Betim - MG<br />
                  CEP: 32670-704<br />
                  <em className="text-gold font-medium not-italic block mt-1">+ Atendimento Online</em>
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 bg-navy text-cream px-8 py-4 rounded-full uppercase text-[10px] md:text-xs tracking-widest font-semibold hover:bg-navy-dark hover:scale-[1.02] transition-all">
                Agendar via WhatsApp
              </a>
              <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 border border-navy/20 text-navy px-8 py-4 rounded-full uppercase text-[10px] md:text-xs tracking-widest font-semibold hover:bg-navy/5 transition-all">
                <Instagram className="w-4 h-4" /> Seguir Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[450px] h-[350px] lg:h-auto rounded-3xl overflow-hidden grayscale-[30%] contrast-[1.1] opacity-90 shadow-2xl hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119973.95759719326!2d-44.2750953!3d-19.9863864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa6c107572d4ce3%3A0xed499e289bf65aa2!2sMariana%20C%C3%A2ndida%20%7C%20Nutricionista%20Esportiva%20%7C%20Emagrecimento%20%7C%20Betim%20MG!5e0!3m2!1spt-BR!2sbr!4v1714088035313!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização do consultório Mariana Cândida"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-navy/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] md:text-xs font-semibold text-charcoal/40 uppercase tracking-widest">
        <p>© {new Date().getFullYear()} Mariana Cândida. Todos os direitos reservados.</p>
        <p>Nutricionista Esportiva</p>
      </div>
    </footer>
  );
}

function App() {
  useReveal();
  return (
    <div className="font-sans antialiased text-charcoal overflow-x-hidden selection:bg-gold/30">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <LocationAndFooter />
    </div>
  );
}

export default App;
