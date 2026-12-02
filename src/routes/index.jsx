import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown, MapPin, Dumbbell, Activity, Users, Clock } from "lucide-react";
import LeadForm from "../components/LeadForm";

const HERO_IMG = "https://media.base44.com/images/public/6b07702ab76580314682fca7/2557a967fb56e5f036e0eaf768acf035_generated_5d2a7df4.jpg";
const GYM_IMG = "https://media.base44.com/images/public/6b07702ab76580314682fca7/caee5b3c5a3759bcb96bde10e4a5704c_generated_2835e807.jpg";

const eyebrow = "flex items-center gap-4 text-[10px] font-extrabold tracking-[0.3em] uppercase";

const globalStyles = `
@keyframes floatA { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-15px) rotate(2deg); } }
@keyframes floatB { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-20px) rotate(-3deg); } }
@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
`;

const AnimatedElement = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { setIsVisible(true); return; }
    const fallback = setTimeout(() => setIsVisible(true), 800 + delay);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { clearTimeout(fallback); setTimeout(() => setIsVisible(true), delay); observer.unobserve(el); }
    }, { threshold: 0.05, rootMargin: '0px 0px 200px 0px' });
    observer.observe(el);
    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, [delay]);
  return (
    <div ref={ref} className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0 blur-none' : 'opacity-0 translate-y-12 blur-sm'} ${className}`}>
      {children}
    </div>
  );
};

function HeroSection() {
  return (
    <section id="topo" className="relative bg-foreground text-background min-h-[85vh] flex flex-col justify-between">
      <style>{globalStyles}</style>
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity" style={{ backgroundImage: `url('${HERO_IMG}')`, backgroundPosition: 'center 20%' }} />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground via-transparent to-transparent" />
      
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="absolute top-1/3 right-[15%] w-4 h-4 bg-primary rounded-full opacity-40 blur-[2px]" style={{ animation: "floatB 8s ease-in-out infinite" }} />
      <div className="absolute bottom-[20%] left-[40%] w-2 h-2 bg-primary rounded-full opacity-30" style={{ animation: "floatA 5s ease-in-out 1s infinite" }} />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 w-full pt-32 pb-16 flex-1 flex items-center">
        <div className="w-full flex justify-between items-end">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="max-w-3xl">
            <p className={`${eyebrow} text-background/60 mb-8`}><span className="h-px w-10 bg-primary" /> FRITZ TRAINER · CENTRO DE TREINAMENTO</p>
            <h1 className="font-display text-7xl sm:text-8xl lg:text-[130px] font-extrabold leading-[0.85] tracking-tighter uppercase">
              SEU FOCO.<br />
              <em className="not-italic text-primary">SUA</em><br />
              EVOLUÇÃO.
            </h1>
            <p className="mt-8 max-w-sm text-background/80 text-sm sm:text-base font-medium leading-relaxed">Treine com propósito. Construa constância. Faça de cada treino um passo à frente.</p>
            <div className="mt-12 flex flex-wrap items-center gap-8">
              <a href="#contato" className="relative overflow-hidden inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-[11px] font-extrabold tracking-[0.2em] uppercase hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xl shadow-primary/20">
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/20 to-transparent animate-[shimmer_3s_ease-in-out_infinite] bg-[length:200%_100%]" />
                <span className="relative">Quero conhecer</span><ArrowUpRight className="relative h-4 w-4" />
              </a>
              <a href="#estrutura" className="group inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.2em] uppercase text-background hover:text-primary transition-colors">
                Explore a academia <ArrowDown className="h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }} className="hidden lg:flex flex-col items-end gap-24 pb-8">
            <div className="flex items-center gap-4 text-xs font-extrabold tracking-widest text-background/50">
              <span className="text-background">01</span>
              <span className="w-16 h-[2px] bg-background/20 relative"><span className="absolute left-0 top-0 h-full w-1/4 bg-primary" /></span>
              <span>04</span>
            </div>
            <div className="relative w-32 h-32 flex items-center justify-center rounded-full border border-primary/30 text-primary group hover:border-primary hover:bg-primary/5 transition-all duration-500 cursor-pointer shadow-[0_0_40px_-10px_hsl(var(--primary)/0.2)]" style={{ animation: "floatA 6s ease-in-out infinite" }}>
              <span className="font-display text-4xl font-extrabold tracking-tighter">FT</span>
              <svg className="absolute inset-0 w-full h-full animate-[spin_12s_linear_infinite] opacity-70 group-hover:opacity-100 transition-opacity" viewBox="0 0 100 100">
                <path id="curve" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                <text className="text-[9.5px] font-extrabold tracking-[0.25em] uppercase fill-primary" width="500">
                  <textPath href="#curve">Train Hard • Train Hard •</textPath>
                </text>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 border-t border-background/10">
        <div className="max-w-[1400px] mx-auto px-6 py-5 flex justify-between text-[9px] font-extrabold tracking-[0.3em] uppercase text-background/50">
          <span>Disciplina é construção diária.</span>
          <span className="hidden sm:inline">Deslize para descobrir ↓</span>
        </div>
      </div>
    </section>
  );
}

function SobreSection() {
  return (
    <section id="sobre" className="bg-background py-32 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle,_hsl(var(--border))_1px,_transparent_1px)] bg-[length:24px_24px] opacity-30" />
      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <AnimatedElement>
          <p className={`${eyebrow} text-muted-foreground mb-6`}><span className="h-px w-8 bg-primary" /> MAIS QUE TREINO</p>
          <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.85] tracking-tighter uppercase text-foreground">
            O PRÓXIMO NÍVEL<br />COMEÇA <em className="not-italic text-primary">AQUI.</em>
          </h2>
        </AnimatedElement>
        <AnimatedElement delay={150} className="lg:pl-12">
          <p className="text-2xl sm:text-3xl font-bold text-foreground leading-tight tracking-tight max-w-lg">Um espaço para quem quer transformar intenção em atitude.</p>
          <p className="mt-6 text-sm text-muted-foreground max-w-md leading-relaxed">Na FRITZ TRAINER, cada jornada começa com uma escolha: dar o primeiro passo. Conheça nosso centro de treinamento, converse com a equipe e descubra a melhor maneira de começar.</p>
          <a href="#contato" className="group mt-10 inline-flex items-center gap-3 text-[11px] font-extrabold tracking-[0.2em] uppercase border-b-2 border-primary pb-2 text-foreground hover:text-primary transition-all">
            Venha conhecer <ArrowUpRight className="h-4 w-4 text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </AnimatedElement>
      </div>
    </section>
  );
}

function EstruturaSection() {
  return (
    <section id="estrutura" className="grid lg:grid-cols-[1.2fr_1fr] bg-foreground text-background">
      <AnimatedElement className="h-full w-full">
        <div className="min-h-[400px] lg:min-h-[700px] h-full w-full bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-1000" style={{ backgroundImage: `url('${GYM_IMG}')` }} role="img" aria-label="Atleta treinando na FRITZ TRAINER" />
      </AnimatedElement>
      <AnimatedElement className="flex items-center bg-foreground relative overflow-hidden" delay={100}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="px-8 sm:px-16 lg:px-24 py-20 lg:py-32 relative z-10">
          <p className={`${eyebrow} text-background/60 mb-6`}><span className="h-px w-8 bg-primary" /> ESPAÇO DE TREINO</p>
          <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.85] tracking-tighter uppercase">
            ESTRUTURA<br />PARA IR<br /><em className="not-italic text-primary">ALÉM.</em>
          </h2>
          <p className="mt-8 text-sm text-background/60 max-w-sm leading-relaxed">Conheça de perto os ambientes e equipamentos disponíveis na FRITZ TRAINER. As fotos oficiais da academia podem entrar aqui para mostrar o espaço como ele realmente é.</p>
          <a href="#contato" className="mt-10 inline-flex items-center gap-4 border border-background/30 px-8 py-4 text-[11px] font-extrabold tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-105 active:scale-95 transition-all duration-300">
            Agende uma visita <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </AnimatedElement>
    </section>
  );
}

function ModalidadesSection() {
  const items = [
    { n: "01", icon: Dumbbell, title: "MUSCULAÇÃO", text: "Treinamento de força com orientação adequada ao seu nível e aos seus objetivos." },
    { n: "02", icon: Activity, title: "CONDICIONAMENTO", text: "Atividades para desenvolver capacidade física e construir uma rotina ativa." },
    { n: "03", icon: Users, title: "ACOMPANHAMENTO", text: "Converse com os profissionais da academia sobre orientação e acompanhamento." },
  ];
  return (
    <section id="modalidades" className="bg-background py-32 relative overflow-hidden">
      <div className="absolute top-40 -right-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <AnimatedElement className="grid lg:grid-cols-2 gap-12 items-end mb-20">
          <div>
            <p className={`${eyebrow} text-muted-foreground mb-6`}><span className="h-px w-8 bg-primary" /> MOVIMENTO COM INTENÇÃO</p>
            <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.85] tracking-tighter uppercase text-foreground">
              ENCONTRE SEU<br /><em className="not-italic text-primary">RITMO.</em>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm lg:ml-auto lg:text-right pb-4">Cada pessoa tem um objetivo. Converse com a equipe para conhecer as opções de treinamento oferecidas pela academia.</p>
        </AnimatedElement>

        <div className="grid md:grid-cols-3 border-t border-border">
          {items.map((it, i) => (
            <AnimatedElement key={it.n} delay={i * 100}>
              <article className="group h-full p-10 border-b md:border-b-0 md:border-r border-border last:border-r-0 hover:bg-secondary/50 transition-colors duration-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                <div className="relative z-10">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-extrabold tracking-[0.3em] text-muted-foreground">{it.n} /</span>
                    <it.icon className="h-6 w-6 text-primary" strokeWidth={2.5} />
                  </div>
                  <h3 className="mt-12 font-display text-3xl sm:text-4xl font-extrabold uppercase text-foreground group-hover:text-primary transition-colors">{it.title}</h3>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed min-h-[60px]">{it.text}</p>
                  <a href="#contato" aria-label={`Consultar sobre ${it.title.toLowerCase()}`} className="mt-10 inline-flex text-primary group-hover:scale-125 transition-transform origin-left">
                    <ArrowUpRight className="h-5 w-5" />
                  </a>
                </div>
              </article>
            </AnimatedElement>
          ))}
        </div>
        <AnimatedElement delay={300}>
          <p className="mt-8 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">Modalidades e serviços sujeitos à confirmação pela equipe da FRITZ TRAINER.</p>
        </AnimatedElement>
      </div>
    </section>
  );
}

function HorariosSection() {
  const dias = [
    ["SEGUNDA-FEIRA", "6 h da manhã, 7 h da manhã, A tarde: 17:15, 18:15, 19:15"],
    ["TERÇA-FEIRA", "6 h da manhã, A tarde: 17:15, 18:15"],
    ["QUARTA-FEIRA", "6 h da manhã, 7 h da manhã, A tarde: 17:15, 18:15, 19:15"],
    ["QUINTA-FEIRA", "6 h da manhã, 7 h da manhã, A tarde: 17:15, 18:15, 19:15"],
    ["SEXTA-FEIRA", "6 h da manhã, 7 h da manhã, A tarde: 17:15"],
    ["SÁBADO", "A confirmar"],
    ["DOMINGO", "A confirmar"],
  ];
  return (
    <section id="horarios" className="bg-secondary/30 py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedElement className="grid lg:grid-cols-2 gap-12 items-end mb-20">
          <div>
            <p className={`${eyebrow} text-muted-foreground mb-6`}><span className="h-px w-8 bg-primary" /> FRITZ TRAINER · INFORMAÇÕES</p>
            <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.85] tracking-tighter uppercase text-foreground">
              HORÁRIO DE<br /><em className="not-italic text-primary">FUNCIONAMENTO.</em>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm lg:ml-auto lg:text-right pb-4">ORGANIZE SUA ROTINA. Confira nossos horários e programe seu treino.</p>
        </AnimatedElement>
        
        <div className="border-t border-border">
          {dias.map(([d, h], i) => (
            <AnimatedElement key={d} delay={i * 50}>
              <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-border hover:bg-background hover:px-8 transition-all duration-500 cursor-default">
                <strong className="font-display text-2xl font-extrabold uppercase text-foreground flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  {d}
                </strong>
                <span className="text-sm text-muted-foreground sm:text-right font-medium">{h}</span>
              </div>
            </AnimatedElement>
          ))}
        </div>
      </div>
    </section>
  );
}

function CitacaoSection() {
  return (
    <section className="bg-primary py-16 sm:py-24 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle,_hsl(var(--primary-foreground))_1px,_transparent_1px)] bg-[length:24px_24px] opacity-[0.03]" />
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-10 relative z-10">
        <AnimatedElement className="flex items-start gap-4 sm:gap-8">
          <span className="font-display text-6xl sm:text-8xl lg:text-9xl leading-none text-primary-foreground opacity-30 mt-2">“</span>
          <p className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.9] tracking-tighter">
            <span className="text-primary-foreground">RESULTADO É CONSEQUÊNCIA<br />DE </span>
            <span className="text-background">CONSTÂNCIA.</span>
          </p>
        </AnimatedElement>
        <AnimatedElement delay={150} className="lg:self-end pb-2">
          <span className="text-[11px] font-extrabold tracking-[0.3em] uppercase text-primary-foreground/80">Um treino de cada vez.</span>
        </AnimatedElement>
      </div>
    </section>
  );
}

function PlanosSection() {
  return (
    <section id="planos" className="bg-background py-32 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <AnimatedElement>
          <p className={`${eyebrow} text-muted-foreground mb-6`}><span className="h-px w-8 bg-primary" /> SUA JORNADA COMEÇA</p>
          <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.85] tracking-tighter uppercase text-foreground">
            ESCOLHA SEU<br /><em className="not-italic text-primary">PRÓXIMO PASSO.</em>
          </h2>
          <p className="mt-8 text-sm text-muted-foreground max-w-md leading-relaxed">Quer saber valores, horários e condições? Fale diretamente com a equipe para receber informações atualizadas sobre os planos.</p>
          <Link to="/Planos" className="mt-10 inline-flex items-center gap-4 bg-foreground text-background px-8 py-4 text-[11px] font-extrabold tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl">
            Consultar planos <ArrowUpRight className="h-4 w-4" />
          </Link>
        </AnimatedElement>
        
        <AnimatedElement delay={150}>
          <div className="relative bg-secondary/50 p-12 sm:p-16 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 overflow-hidden group border border-border/50">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500" />
            <div className="font-display text-8xl font-extrabold text-primary leading-none tracking-tighter">FT<span className="text-foreground">×</span></div>
            <p className="mt-12 font-display text-3xl sm:text-4xl uppercase text-foreground font-extrabold leading-[0.9] tracking-tighter">
              SEU OBJETIVO<br /><span className="text-primary">COMEÇA COM UMA CONVERSA.</span>
            </p>
            <small className="mt-8 block text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground/80">Planos e condições disponíveis diretamente com a academia.</small>
          </div>
        </AnimatedElement>
      </div>
    </section>
  );
}

function ContatoSection() {
  return (
    <section id="contato" className="relative bg-foreground text-background py-32 overflow-hidden">
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-20 right-20 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
        <AnimatedElement>
          <p className={`${eyebrow} text-background/60 mb-6`}><span className="h-px w-8 bg-primary" /> VAMOS CONVERSAR?</p>
          <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.85] tracking-tighter uppercase text-background">
            CHEGOU A HORA<br />DE <em className="not-italic text-primary">COMEÇAR.</em>
          </h2>
          <p className="mt-8 text-sm text-background/60 max-w-sm leading-relaxed">Preencha seus dados e indique como prefere ser atendido. Nossa equipe retornará o mais breve possível.</p>
        </AnimatedElement>
        <AnimatedElement delay={150} className="bg-background/5 p-8 sm:p-12 border border-background/10 backdrop-blur-sm">
          <div className="text-background [&_label]:text-background/80 [&_label]:text-[10px] [&_label]:font-extrabold [&_label]:tracking-[0.2em] [&_label]:uppercase [&_input]:text-background [&_input]:bg-transparent [&_select]:bg-transparent [&_select]:text-background [&_input]:border-b [&_input]:border-background/30 [&_input]:rounded-none [&_input]:px-0 [&_input]:pb-2 [&_input]:focus:border-primary [&_input]:focus:ring-0 [&_select]:border-b [&_select]:border-background/30 [&_select]:rounded-none [&_select]:px-0 [&_select]:pb-2 [&_select]:focus:border-primary [&_select]:focus:ring-0 [&_input]:placeholder:text-background/30 [&_button]:bg-primary [&_button]:text-primary-foreground [&_button]:text-[11px] [&_button]:font-extrabold [&_button]:tracking-[0.2em] [&_button]:uppercase [&_button]:rounded-none [&_button]:px-8 [&_button]:py-4 [&_button:hover]:scale-105 [&_button:active]:scale-95 [&_button]:transition-all">
            <LeadForm origem="Home" />
          </div>
        </AnimatedElement>
      </div>
    </section>
  );
}

function LocalizacaoSection() {
  return (
    <section id="localizacao" className="bg-secondary/20 py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedElement className="grid lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <p className={`${eyebrow} text-muted-foreground mb-6`}><span className="h-px w-8 bg-primary" /> COMO NOS ENCONTRAR</p>
            <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.85] tracking-tighter uppercase text-foreground">
              ESTAMOS<br /><em className="not-italic text-primary">POR AQUI.</em>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm lg:ml-auto lg:text-right pb-4">Venha conhecer a FRITZ TRAINER e descubra um novo espaço para sua evolução.</p>
        </AnimatedElement>
        
        <div className="grid lg:grid-cols-[1fr_2.5fr] gap-0 border border-border overflow-hidden shadow-2xl shadow-foreground/5">
          <AnimatedElement className="h-full">
            <div className="bg-foreground text-background p-10 sm:p-14 h-full flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors" />
              <MapPin className="h-8 w-8 text-primary mb-8 relative z-10" />
              <h3 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tighter mb-4 relative z-10">FRITZ TRAINER</h3>
              <p className="text-sm text-background/60 leading-relaxed relative z-10">R. Abilio Jose Fritz, 32<br />Bom Pastor – Muriaé/MG</p>
              
              <a href="https://maps.app.goo.gl/z14gWzEJz12D1QPn9" target="_blank" rel="noopener noreferrer" className="mt-12 inline-flex items-center gap-3 self-start bg-primary text-primary-foreground px-6 py-4 text-[11px] font-extrabold tracking-[0.2em] uppercase hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 relative z-10">
                Como chegar <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </AnimatedElement>
          <AnimatedElement delay={100} className="h-full min-h-[400px]">
            <iframe title="Mapa FRITZ TRAINER" className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-1000" loading="lazy" src="https://www.google.com/maps?q=R.+Abilio+Jose+Fritz,+32,+Bom+Pastor,+Muria%C3%A9,+MG&output=embed" />
          </AnimatedElement>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <SobreSection />
      <EstruturaSection />
      <ModalidadesSection />
      <HorariosSection />
      <CitacaoSection />
      <PlanosSection />
      <ContatoSection />
      <LocalizacaoSection />
    </div>
  );
}

export const Route = createFileRoute("/")({ component: Home, ssr: false });
