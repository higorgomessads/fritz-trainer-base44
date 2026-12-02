import { Link } from "@tanstack/react-router";
import { ArrowUp, MapPin } from "lucide-react";

const LOGO = "https://media.base44.com/images/public/6b07702ab76580314682fca7/3ea841fedc464b99d63be4f9d4d967bb_fritz-trainer_vercel_app_logo-fritz-trainer_9f7fd218.png";

export default function Footer() {
  return (
    <footer className="relative bg-foreground text-background overflow-hidden">
      <div className="absolute -bottom-24 left-1/3 w-[500px] h-[250px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-[1fr_1.2fr_1fr] gap-10 items-center">
        <Link to="/" aria-label="FRITZ TRAINER">
          <img
            src={LOGO}
            alt="FRITZ TRAINER"
            onError={(e) => { e.target.style.display = "none"; e.target.nextElementSibling.style.display = "inline"; }}
            className="h-14 w-auto object-contain"
          />
          <span className="font-display text-4xl font-extrabold" style={{ display: "none" }}>FRITZ TRAINER</span>
        </Link>
        <div>
          <p className="font-display text-xl font-extrabold uppercase tracking-wider">Centro de Treinamento</p>
          <p className="mt-1 text-[11px] font-bold tracking-[0.2em] uppercase text-primary">Foco no processo. Orgulho da evolução.</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-background/75"><MapPin className="h-4 w-4 text-primary" /> R. Abilio Jose Fritz, 32 · Bom Pastor – Muriaé/MG</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-bold tracking-[0.15em] uppercase text-background/80">
            <Link to="/Planos" className="hover:text-primary transition-colors">Planos</Link>
            <Link to="/Contato" className="hover:text-primary transition-colors">Contato</Link>
            <Link to="/login" className="hover:text-primary transition-colors">Área restrita</Link>
          </div>
        </div>
        <a href="#topo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="md:justify-self-end inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase hover:text-primary transition-colors">Voltar ao topo <ArrowUp className="h-4 w-4" /></a>
      </div>
      <div className="relative border-t border-background/15">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between gap-2 text-[11px] text-background/70">
          <span>© 2026 FRITZ TRAINER. Todos os direitos reservados.</span>
          <span className="font-bold tracking-[0.2em] uppercase">Feito para quem escolhe evoluir.</span>
        </div>
      </div>
    </footer>
  );
}