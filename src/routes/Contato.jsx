import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin, Clock, MessageCircle, ArrowUpRight } from "lucide-react";
import AnimatedElement from "../components/AnimatedElement";
import LeadForm from "../components/LeadForm";

function Contato() {
  const cards = [
    { icon: MapPin, title: "ENDEREÇO", text: "R. Abilio Jose Fritz, 32 — Bom Pastor, Muriaé/MG" },
    { icon: Clock, title: "HORÁRIOS", text: "Segunda a sexta, a partir das 6 h. Sábado e domingo a confirmar." },
    { icon: MessageCircle, title: "ATENDIMENTO", text: "Envie seus dados e a equipe retorna pelo WhatsApp informado." },
  ];
  return (
    <div>
      <section className="relative bg-foreground text-background min-h-[40vh] flex items-center overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-primary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="hidden sm:block absolute right-20 top-20 w-3 h-3 bg-primary" style={{ animation: "floatC 9s ease-in-out 4s infinite" }} />
        <div className="hidden sm:block absolute right-1/3 bottom-14 w-2 h-2 bg-accent" style={{ animation: "floatB 6s ease-in-out 2s infinite" }} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="relative max-w-7xl mx-auto px-6 py-20 w-full">
          <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.25em] uppercase text-background/80"><span className="h-px w-8 bg-primary" /> VAMOS CONVERSAR?</p>
          <h1 className="mt-5 text-6xl sm:text-8xl font-extrabold leading-[0.9] tracking-tighter">CHEGOU A HORA<br />DE <em className="not-italic bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-x">COMEÇAR.</em></h1>
        </motion.div>
      </section>

      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <AnimatedElement key={c.title} delay={i * 80}>
              <div className="bg-card border border-border p-8 h-full hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.3)] transition-all duration-500">
                <c.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-6 text-3xl font-extrabold">{c.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{c.text}</p>
              </div>
            </AnimatedElement>
          ))}
        </div>
      </section>

      <section className="bg-muted py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-start">
          <AnimatedElement>
            <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.25em] uppercase text-foreground"><span className="h-px w-8 bg-primary" /> ENVIE SEU INTERESSE</p>
            <h2 className="mt-6 text-5xl sm:text-6xl font-extrabold leading-[0.9]">FALE COM A<br /><em className="not-italic text-primary">EQUIPE.</em></h2>
            <p className="mt-6 text-sm text-muted-foreground max-w-sm">Preencha seus dados e indique como prefere ser atendido. Responderemos o mais breve possível.</p>
          </AnimatedElement>
          <AnimatedElement delay={120}>
            <div className="bg-card border border-border p-8">
              <LeadForm origem="Contato" />
            </div>
          </AnimatedElement>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <h2 className="text-5xl sm:text-6xl font-extrabold leading-[0.9]">ESTAMOS <em className="not-italic text-primary">POR AQUI.</em></h2>
              <a href="https://www.google.com/maps/dir/?api=1&destination=R.%20Abilio%20Jose%20Fritz%2C%2046%2C%20Bom%20Pastor%2C%20Muria%C3%A9%2C%20MG" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 bg-primary text-primary-foreground px-6 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:shadow-lg hover:shadow-primary/30 transition-all">Como chegar <ArrowUpRight className="h-4 w-4" /></a>
            </div>
            <iframe title="Mapa FRITZ TRAINER" className="w-full h-[360px] border-0 bg-muted" loading="lazy" src="https://www.google.com/maps?q=R.+Abilio+Jose+Fritz,+46,+Bom+Pastor,+Muria%C3%A9,+MG&output=embed" />
          </AnimatedElement>
        </div>
      </section>
    </div>
  );
}

export const Route = createFileRoute("/Contato")({ component: Contato, ssr: false });
