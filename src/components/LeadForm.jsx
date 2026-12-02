import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { ArrowUpRight, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export default function LeadForm({ origem = "Site", dark = true }) {
  const [form, setForm] = useState({ nome: "", telefone: "", interesse: "Quero conhecer a academia" });
  const [status, setStatus] = useState("idle");
  const [msg, setMsg] = useState("");

  const handle = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.nome.trim() || !form.telefone.trim()) {
      setStatus("error");
      setMsg("Preencha seu nome e telefone para continuarmos.");
      return;
    }
    setStatus("loading");
    try {
      await base44.entities.Contato.create({ ...form, origem, status: "novo" });
      setStatus("success");
      setMsg("Recebemos seu interesse! Nossa equipe entrará em contato em breve.");
      setForm({ nome: "", telefone: "", interesse: "Quero conhecer a academia" });
    } catch (err) {
      setStatus("error");
      setMsg("Não foi possível enviar agora. Tente novamente em instantes.");
    }
  };

  const inputCls =
    "w-full bg-transparent border-0 border-b border-border/40 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary transition-colors";
  const labelCls = "block text-[11px] font-bold tracking-[0.2em] uppercase text-foreground/80 mb-1";

  return (
    <form onSubmit={submit} className="space-y-6">
      <div>
        <label className={labelCls}>Seu nome</label>
        <input className={inputCls} value={form.nome} onChange={handle("nome")} placeholder="Como podemos te chamar?" type="text" />
      </div>
      <div>
        <label className={labelCls}>Telefone / WhatsApp</label>
        <input className={inputCls} value={form.telefone} onChange={handle("telefone")} placeholder="(00) 00000-0000" type="tel" />
      </div>
      <div>
        <label className={labelCls}>O que você quer saber?</label>
        <select className={`${inputCls} bg-card/0`} value={form.interesse} onChange={handle("interesse")}>
          <option className="bg-background text-foreground">Quero conhecer a academia</option>
          <option className="bg-background text-foreground">Planos e valores</option>
          <option className="bg-background text-foreground">Horários de funcionamento</option>
          <option className="bg-background text-foreground">Modalidades e treinamento</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="relative overflow-hidden w-full flex items-center justify-between bg-primary text-primary-foreground px-6 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 disabled:opacity-70"
      >
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/20 to-transparent animate-[shimmer_3s_ease-in-out_infinite] bg-[length:200%_100%]" />
        <span className="relative">{status === "loading" ? "Enviando..." : "Enviar interesse"}</span>
        {status === "loading" ? <Loader2 className="relative h-4 w-4 animate-spin" /> : <ArrowUpRight className="relative h-4 w-4" />}
      </button>
      {status === "success" && (
        <p className="flex items-start gap-2 text-sm text-primary" role="status">
          <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" /> {msg}
        </p>
      )}
      {status === "error" && (
        <p className="flex items-start gap-2 text-sm text-destructive" role="alert">
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" /> {msg}
        </p>
      )}
    </form>
  );
}