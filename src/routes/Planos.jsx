import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { ArrowUpRight, Check, Loader2, AlertCircle } from "lucide-react";
import AnimatedElement from "../components/AnimatedElement";
import LeadForm from "../components/LeadForm";

const staticFallback = [
  { id: "f1", nome: "Mensal", descricao: "Acesso ao centro de treinamento por 30 dias, com orientação da equipe.", preco: 120, duracao_dias: 30, ativo: true },
  { id: "f2", nome: "Trimestral", descricao: "Três meses de treino com constância e economia no valor mensal.", preco: 320, duracao_dias: 90, ativo: true },
  { id: "f3", nome: "Semestral", descricao: "Seis meses de evolução contínua com acompanhamento da equipe.", preco: 600, duracao_dias: 180, ativo: true },
  { id: "f4", nome: "Anual", descricao: "O melhor custo-benefício para quem leva a evolução a sério.", preco: 1100, duracao_dias: 365, ativo: true },
];

const fmt = (v) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function Planos() {
  const [planos, setPlanos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    base44.entities.Plano.filter({ ativo: true }, "preco", 50)
      .then(setPlanos)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const items = planos.length > 0 ? planos : staticFallback;

  const choose = (p) => {
    setSelected(p);
    setTimeout(() => document.getElementById("interesse")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <div>
      <section className="relative bg-foreground text-background min-h-[40vh] flex items-center overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] bg-primary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="hidden sm:block absolute right-16 top-16 w-3 h-3 bg-primary" style={{ animation: "floatA 8s ease-in-out infinite" }} />
        <div className="hidden sm:block absolute right-1/3 bottom-12 w-2 h-2 bg-accent" style={{ animation: "floatB 6s ease-in-out 2s infinite" }} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="relative max-w-7xl mx-auto px-6 py-20 w-full">
          <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.25em] uppercase text-background/80"><span className="h-px w-8 bg-primary" /> SUA JORNADA COMEÇA</p>
          <h1 className="mt-5 text-6xl sm:text-8xl font-extrabold leading-[0.9] tracking-tighter">ESCOLHA SEU<br /><em className="not-italic bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-x">PRÓXIMO PASSO.</em></h1>
          <p className="mt-5 max-w-md text-sm text-background/75">Planos pensados para cada ritmo. Escolha o seu e fale com a equipe para começar.</p>
        </motion.div>
      </section>

      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-6">
          {loading && (
            <div className="flex items-center justify-center gap-3 py-10 text-muted-foreground" role="status">
              <Loader2 className="h-5 w-5 animate-spin text-primary" /> Carregando planos...
            </div>
          )}
          {error && !loading && (
            <p className="flex items-center gap-2 text-sm text-destructive mb-6" role="alert"><AlertCircle className="h-4 w-4" /> Não foi possível carregar os planos agora. Exibindo valores de referência.</p>
          )}
          <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 ${loading ? "opacity-0" : "opacity-100"} transition-opacity`}>
            {items.map((p, i) => (
              <AnimatedElement key={p.id} delay={i * 80}>
                <div className="p-px bg-gradient-to-br from-primary/60 via-transparent to-accent/50 h-full hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.3)] transition-all duration-500">
                  <div className="bg-card h-full p-8 flex flex-col">
                    <span className="text-[11px] font-bold tracking-[0.2em] text-muted-foreground">{p.duracao_dias} DIAS</span>
                    <h3 className="mt-4 text-4xl font-extrabold">{p.nome}</h3>
                    <p className="mt-4 font-display text-5xl font-extrabold text-primary">{fmt(p.preco)}</p>
                    <p className="mt-4 text-sm text-muted-foreground flex-1">{p.descricao}</p>
                    <ul className="mt-6 space-y-2 text-sm text-foreground">
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Acesso ao centro de treinamento</li>
                      <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Orientação da equipe</li>
                    </ul>
                    <button onClick={() => choose(p)} className="relative overflow-hidden mt-8 w-full flex items-center justify-between bg-primary text-primary-foreground px-5 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:shadow-lg hover:shadow-primary/30 transition-all">
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/20 to-transparent animate-[shimmer_3s_ease-in-out_infinite] bg-[length:200%_100%]" />
                      <span className="relative">Tenho interesse</span><ArrowUpRight className="relative h-4 w-4" />
                    </button>
                  </div>
                </div>
              </AnimatedElement>
            ))}
          </div>
          {!loading && items.length === 0 && <p className="text-center text-muted-foreground py-10">Nenhum plano disponível no momento.</p>}
        </div>
      </section>

      <section id="interesse" className="relative bg-foreground text-background py-24 overflow-hidden">
        <div className="absolute -bottom-20 right-0 w-96 h-96 bg-primary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14">
          <AnimatedElement>
            <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.25em] uppercase text-background/80"><span className="h-px w-8 bg-primary" /> FALE COM A EQUIPE</p>
            <h2 className="mt-6 text-5xl sm:text-7xl font-extrabold leading-[0.9]">QUERO<br /><em className="not-italic text-primary">COMEÇAR.</em></h2>
            <p className="mt-6 text-sm text-background/75 max-w-sm">
              {selected ? `Você selecionou o plano ${selected.nome} (${fmt(selected.preco)}). Deixe seus dados e retornamos para finalizar.` : "Escolha um plano acima ou envie seus dados para receber informações atualizadas."}
            </p>
          </AnimatedElement>
          <AnimatedElement delay={120}>
            <div className="text-background [&_label]:text-background [&_input]:text-background [&_select]:text-background [&_input]:border-background/30 [&_select]:border-background/30 [&_input]:placeholder:text-background/50">
              <LeadForm key={selected?.id || "none"} origem={selected ? `Plano ${selected.nome}` : "Planos"} />
            </div>
          </AnimatedElement>
        </div>
      </section>
    </div>
  );
}

export const Route = createFileRoute("/Planos")({ component: Planos, ssr: false });
