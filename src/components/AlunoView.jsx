import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { base44 } from "@/api/base44Client";
import { Loader2, AlertCircle, CheckCircle2, LogOut, CalendarDays, Wallet, User } from "lucide-react";
import useAuth from "./useAuth";

const fmtMoney = (v) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const fmtDate = (d) => (d ? new Date(d.length <= 10 ? d + "T12:00:00" : d).toLocaleDateString("pt-BR") : "—");
const inputCls = "w-full bg-background border border-border px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary transition-colors";

export default function AlunoView() {
  const navigate = useNavigate();
  const { user, aluno, isAdmin, loading, reload } = useAuth();
  const [matricula, setMatricula] = useState(null);
  const [plano, setPlano] = useState(null);
  const [pagamentos, setPagamentos] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ telefone: "", endereco: "" });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState("");

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login", ...{ replace: true } });
  }, [loading, user, navigate]);

  useEffect(() => {
    if (!aluno) { setDataLoading(false); return; }
    setForm({ telefone: aluno.telefone || "", endereco: aluno.endereco || "" });
    (async () => {
      try {
        const ms = await base44.entities.Matricula.filter({ aluno_id: aluno.id }, "-created_date", 10);
        const m = ms && ms[0] ? ms[0] : null;
        setMatricula(m);
        if (m) {
          const pls = await base44.entities.Plano.filter({ id: m.plano_id }, "-created_date", 1);
          setPlano(pls && pls[0] ? pls[0] : null);
          const pgs = await base44.entities.Pagamento.filter({ matricula_id: m.id }, "-data_pagamento", 50);
          setPagamentos(pgs || []);
        }
      } catch (e) {
        setError("Não foi possível carregar seus dados. Tente novamente mais tarde.");
      } finally {
        setDataLoading(false);
      }
    })();
  }, [aluno]);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true); setSaved(""); setError("");
    try {
      await base44.entities.Aluno.update(aluno.id, { telefone: form.telefone, endereco: form.endereco });
      setSaved("Dados atualizados com sucesso!");
      reload();
    } catch (err) {
      setError("Não foi possível salvar as alterações.");
    } finally {
      setSaving(false);
    }
  };

  const logout = async () => { await base44.auth.logout("/"); };

  if (loading || (user && dataLoading)) {
    return <div className="min-h-[60vh] flex items-center justify-center gap-3 text-muted-foreground" role="status"><Loader2 className="h-5 w-5 animate-spin text-primary" /> Carregando sua área...</div>;
  }
  if (!user) return null;

  const statusColor = matricula?.status === "ativa" ? "bg-primary text-primary-foreground" : "bg-destructive text-destructive-foreground";

  return (
    <div className="bg-background">
      <section className="relative bg-foreground text-background py-16 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.25em] uppercase text-background/80"><span className="h-px w-8 bg-primary" /> ÁREA DO ALUNO</p>
            <h1 className="mt-4 text-5xl sm:text-7xl font-extrabold leading-[0.9]">OLÁ, <em className="not-italic text-primary">{(aluno?.nome || user.full_name || "ALUNO").split(" ")[0]}.</em></h1>
          </div>
          <div className="flex gap-3">
            {isAdmin && <Link to="/admin" className="border border-background/50 px-5 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">Painel admin</Link>}
            <button onClick={logout} className="inline-flex items-center gap-2 border border-background/50 px-5 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"><LogOut className="h-4 w-4" /> Sair</button>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
        {error && <p className="flex items-center gap-2 text-sm text-destructive" role="alert"><AlertCircle className="h-4 w-4" />{error}</p>}

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card border border-border p-8 hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.3)] transition-all duration-500">
            <CalendarDays className="h-6 w-6 text-primary" />
            <h2 className="mt-4 text-3xl font-extrabold">MEU PLANO</h2>
            {matricula ? (
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Plano</dt><dd className="font-semibold text-foreground">{plano?.nome || "—"}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Status</dt><dd><span className={`px-2 py-1 text-[11px] font-bold uppercase tracking-wider ${statusColor}`}>{matricula.status}</span></dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Início</dt><dd className="text-foreground">{fmtDate(matricula.data_inicio)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Vencimento</dt><dd className="font-semibold text-foreground">{fmtDate(matricula.data_vencimento)}</dd></div>
              </dl>
            ) : (
              <div className="mt-4 text-sm text-muted-foreground">
                <p>Você ainda não possui uma matrícula ativa.</p>
                <Link to="/Planos" className="mt-4 inline-block bg-primary text-primary-foreground px-5 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:shadow-lg hover:shadow-primary/30 transition-all">Ver planos</Link>
              </div>
            )}
          </div>

          <div className="bg-card border border-border p-8 hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.3)] transition-all duration-500">
            <User className="h-6 w-6 text-primary" />
            <h2 className="mt-4 text-3xl font-extrabold">MEUS DADOS</h2>
            <form onSubmit={save} className="mt-4 space-y-4 text-sm">
              <div><span className="text-muted-foreground">Nome</span><p className="font-semibold text-foreground">{aluno?.nome || user.full_name}</p></div>
              <div><span className="text-muted-foreground">E-mail</span><p className="font-semibold text-foreground">{user.email}</p></div>
              <div><label className="text-muted-foreground">Telefone</label><input className={inputCls} value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} placeholder="(00) 00000-0000" /></div>
              <div><label className="text-muted-foreground">Endereço</label><input className={inputCls} value={form.endereco} onChange={(e) => setForm({ ...form, endereco: e.target.value })} placeholder="Rua, número, bairro" /></div>
              <button type="submit" disabled={saving || !aluno} className="bg-foreground text-background px-5 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-60">{saving ? "Salvando..." : "Salvar alterações"}</button>
              {saved && <p className="flex items-center gap-2 text-primary" role="status"><CheckCircle2 className="h-4 w-4" />{saved}</p>}
            </form>
          </div>
        </div>

        <div className="bg-card border border-border p-8">
          <Wallet className="h-6 w-6 text-primary" />
          <h2 className="mt-4 text-3xl font-extrabold">HISTÓRICO DE PAGAMENTOS</h2>
          {pagamentos.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">Nenhum pagamento registrado até o momento.</p>
          ) : (
            <div className="table-scroll mt-4">
              <table className="w-full text-sm min-w-[480px]">
                <thead><tr className="text-left text-[11px] uppercase tracking-[0.2em] text-muted-foreground border-b border-border"><th className="py-3">Data</th><th>Método</th><th>Valor</th></tr></thead>
                <tbody>
                  {pagamentos.map((p) => (
                    <tr key={p.id} className="border-b border-border hover:bg-secondary transition-colors"><td className="py-3 text-foreground">{fmtDate(p.data_pagamento)}</td><td className="text-foreground">{p.metodo}</td><td className="font-semibold text-foreground">{fmtMoney(p.valor)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}