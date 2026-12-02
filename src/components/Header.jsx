import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { panelHome } from "@/lib/panelHome";

const LOGO = "https://media.base44.com/images/public/6b07702ab76580314682fca7/3ea841fedc464b99d63be4f9d4d967bb_fritz-trainer_vercel_app_logo-fritz-trainer_9f7fd218.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { user } = useAuth();
  const [panel, setPanel] = useState("/login");
  const close = () => setOpen(false);

  // Quem já entrou vai direto para o próprio painel (admin ativo ou área do aluno).
  useEffect(() => {
    let active = true;
    if (!user) { setPanel("/login"); return; }
    panelHome().then((p) => { if (active) setPanel(p); });
    return () => { active = false; };
  }, [user]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const linkCls = "text-[10px] font-extrabold tracking-[0.15em] uppercase text-background/70 hover:text-primary transition-colors whitespace-nowrap";
  const activeLinkCls = "text-[10px] font-extrabold tracking-[0.15em] uppercase text-background hover:text-primary transition-colors whitespace-nowrap";

  return (
    <>
      <div className="bg-primary text-primary-foreground hidden sm:block">
        <div className="max-w-[1400px] mx-auto px-6 py-2.5 flex items-center justify-between text-[9px] font-extrabold tracking-[0.3em] uppercase">
          <span>Centro de Treinamento</span>
          <span>Movimento • Foco • Evolução</span>
        </div>
      </div>
      <header className="sticky top-0 z-50 bg-foreground text-background border-b border-background/10 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between gap-4 xl:gap-8">
          <Link to="/" aria-label="FRITZ TRAINER — início" className="flex items-center shrink-0" onClick={close}>
            <img
              src={LOGO}
              alt="Logo FRITZ TRAINER"
              className="h-10 w-auto object-contain"
              onError={(e) => { e.target.style.display = "none"; e.target.nextElementSibling.style.display = "inline"; }}
            />
            <span className="font-display text-3xl font-extrabold text-background tracking-tighter" style={{ display: "none" }}>FRITZ<span className="text-primary">TRAINER</span></span>
          </Link>

          <div className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-center">
            <nav className="flex items-center gap-5 xl:gap-7 border-r border-background/20 pr-6 xl:pr-8" aria-label="Navegação principal">
              <Link to="/" className={pathname === '/' ? activeLinkCls : linkCls}>Início</Link>
              <Link to="/Planos" className={pathname === '/Planos' ? activeLinkCls : linkCls}>Planos</Link>
              <Link to="/Contato" className={pathname === '/Contato' ? activeLinkCls : linkCls}>Contato</Link>
              <Link to={panel} className="flex items-center gap-1.5 bg-primary text-primary-foreground px-4 py-2 text-[9px] font-extrabold tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                {user ? "Meu painel" : "Área restrita"} <ArrowUpRight className="h-3 w-3" />
              </Link>
            </nav>
            <nav className="flex items-center gap-5 xl:gap-7" aria-label="Navegação de âncoras">
              <a href="/#sobre" className={linkCls}>A academia</a>
              <a href="/#estrutura" className={linkCls}>Estrutura</a>
              <a href="/#horarios" className={linkCls}>Horários</a>
              <a href="/#modalidades" className={linkCls}>Treinamento</a>
            </nav>
          </div>

          <div className="hidden lg:flex shrink-0">
            <a href="/#contato" className="relative overflow-hidden inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3.5 text-[10px] font-extrabold tracking-[0.2em] uppercase hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/20 to-transparent animate-[shimmer_3s_ease-in-out_infinite] bg-[length:200%_100%]" />
              <span className="relative">Fale com a equipe</span><ArrowUpRight className="relative h-3 w-3" />
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-background hover:text-primary transition-colors ml-auto"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </header>

      {/* Backdrop + painel mobile */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-foreground/80 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={close}
        aria-hidden="true"
      />
      <div
        className={`lg:hidden fixed top-0 right-0 z-50 h-full w-[85%] max-w-sm bg-foreground text-background p-6 overflow-y-auto transform transition-transform duration-500 ease-out border-l border-background/10 ${open ? "translate-x-0" : "translate-x-full"}`}
        role="dialog"
        aria-label="Menu de navegação"
      >
        <div className="flex justify-end">
          <button onClick={close} aria-label="Fechar menu" className="p-2 hover:text-primary transition-colors"><X className="h-7 w-7" /></button>
        </div>
        <nav className="mt-8 flex flex-col" aria-label="Navegação mobile">
          <Link to="/" onClick={close} className="py-4 border-b border-background/10 font-display text-4xl font-extrabold uppercase hover:text-primary transition-colors">Início</Link>
          <Link to="/Planos" onClick={close} className="py-4 border-b border-background/10 font-display text-4xl font-extrabold uppercase hover:text-primary transition-colors">Planos</Link>
          <Link to="/Contato" onClick={close} className="py-4 border-b border-background/10 font-display text-4xl font-extrabold uppercase hover:text-primary transition-colors">Contato</Link>
          <a href="/#sobre" onClick={close} className="py-4 mt-4 text-xs font-extrabold tracking-[0.2em] uppercase text-background/70 hover:text-primary transition-colors">A academia</a>
          <a href="/#estrutura" onClick={close} className="py-4 text-xs font-extrabold tracking-[0.2em] uppercase text-background/70 hover:text-primary transition-colors">Estrutura</a>
          <a href="/#horarios" onClick={close} className="py-4 text-xs font-extrabold tracking-[0.2em] uppercase text-background/70 hover:text-primary transition-colors">Horários</a>
          <a href="/#modalidades" onClick={close} className="py-4 text-xs font-extrabold tracking-[0.2em] uppercase text-background/70 hover:text-primary transition-colors">Treinamento</a>
          
          <Link to={panel} onClick={close} className="mt-8 inline-flex items-center justify-between border border-background/30 px-6 py-5 text-[11px] font-extrabold tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
            {user ? "Meu painel" : "Área restrita"} <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a href="/#contato" onClick={close} className="mt-4 relative overflow-hidden inline-flex items-center justify-between bg-primary text-primary-foreground px-6 py-5 text-[11px] font-extrabold tracking-[0.2em] uppercase">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/20 to-transparent animate-[shimmer_3s_ease-in-out_infinite] bg-[length:200%_100%]" />
            <span className="relative">Fale com a equipe</span><ArrowUpRight className="relative h-4 w-4" />
          </a>
        </nav>
      </div>
    </>
  );
}