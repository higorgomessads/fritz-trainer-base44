import { useEffect, useMemo, useState, useCallback } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { base44 } from "@/api/base44Client";
import { Loader2, AlertCircle, LayoutDashboard, Users, Layers, ClipboardList, Wallet, Inbox, Menu, X, LogOut, Plus, Pencil, Trash2, Search, MessageCircle, UserPlus, Home, User } from "lucide-react";
import useAuth from "./useAuth";

const money = (v) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const dt = (d) => (d ? new Date(String(d).length <= 10 ? d + "T12:00:00" : d).toLocaleDateString("pt-BR") : "—");
const today = () => new Date().toISOString().slice(0, 10);
const addDays = (d, n) => { const x = new Date(d + "T12:00:00"); x.setDate(x.getDate() + Number(n || 0)); return x.toISOString().slice(0, 10); };
const wa = (tel) => `https://wa.me/55${String(tel || "").replace(/\D/g, "")}`;

const inputCls = "w-full bg-background border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary transition-colors";
const btnPrimary = "inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-xs font-bold tracking-[0.15em] uppercase hover:shadow-lg hover:shadow-primary/30 transition-all";
const btnGhost = "inline-flex items-center gap-1 border border-border px-3 py-2 text-xs font-bold uppercase tracking-wider text-foreground hover:bg-secondary transition-colors";

// Definição dos módulos CRUD
const MODULES = {
  alunos: {
    label: "Alunos", entity: "Aluno", icon: Users,
    fields: [
      { k: "nome", l: "Nome completo", req: true },
      { k: "email", l: "E-mail", type: "email" },
      { k: "telefone", l: "Telefone / WhatsApp" },
      { k: "data_nascimento", l: "Data de nascimento", type: "date" },
      { k: "endereco", l: "Endereço" },
      { k: "observacoes", l: "Observações", type: "textarea" },
      { k: "status", l: "Status", type: "select", options: ["ativo", "inativo"], def: "ativo" },
    ],
    cols: ["nome", "email", "telefone", "status"], filter: { k: "status", options: ["ativo", "inativo"] },
  },
  planos: {
    label: "Planos", entity: "Plano", icon: Layers,
    fields: [
      { k: "nome", l: "Nome do plano", req: true },
      { k: "descricao", l: "Descrição", type: "textarea" },
      { k: "preco", l: "Preço (R$)", type: "number", req: true },
      { k: "duracao_dias", l: "Duração (dias)", type: "number", req: true },
      { k: "ativo", l: "Ativo", type: "select", options: ["true", "false"], def: "true", bool: true },
    ],
    cols: ["nome", "preco", "duracao_dias", "ativo"], filter: { k: "ativo", options: ["true", "false"] },
  },
  matriculas: {
    label: "Matrículas", entity: "Matricula", icon: ClipboardList,
    fields: [
      { k: "aluno_id", l: "Aluno", type: "ref", ref: "alunos", req: true },
      { k: "plano_id", l: "Plano", type: "ref", ref: "planos", req: true },
      { k: "data_inicio", l: "Data de início", type: "date", def: today() },
      { k: "data_vencimento", l: "Data de vencimento", type: "date" },
      { k: "status", l: "Status", type: "select", options: ["ativa", "vencida", "cancelada"], def: "ativa" },
    ],
    cols: ["aluno_id", "plano_id", "data_vencimento", "status"], filter: { k: "status", options: ["ativa", "vencida", "cancelada"] },
  },
  pagamentos: {
    label: "Pagamentos", entity: "Pagamento", icon: Wallet,
    fields: [
      { k: "matricula_id", l: "Matrícula", type: "ref", ref: "matriculas", req: true },
      { k: "valor", l: "Valor (R$)", type: "number", req: true },
      { k: "data_pagamento", l: "Data do pagamento", type: "date", def: today() },
      { k: "metodo", l: "Método", type: "select", options: ["Pix", "Dinheiro", "Cartão de Crédito", "Cartão de Débito"], def: "Pix" },
      { k: "observacoes", l: "Observações", type: "textarea" },
    ],
    cols: ["matricula_id", "valor", "data_pagamento", "metodo"], filter: { k: "metodo", options: ["Pix", "Dinheiro", "Cartão de Crédito", "Cartão de Débito"] },
  },
  contatos: {
    label: "Leads / Contatos", entity: "Contato", icon: Inbox,
    fields: [
      { k: "nome", l: "Nome", req: true },
      { k: "telefone", l: "Telefone / WhatsApp", req: true },
      { k: "interesse", l: "Interesse" },
      { k: "origem", l: "Origem" },
      { k: "status", l: "Status", type: "select", options: ["novo", "em_atendimento", "convertido", "arquivado"], def: "novo" },
    ],
    cols: ["nome", "telefone", "interesse", "status"], filter: { k: "status", options: ["novo", "em_atendimento", "convertido", "arquivado"] },
  },
};

export default function AdminView() {
  const navigate = useNavigate();
  const { user, isAdmin, loading } = useAuth();
  const [section, setSection] = useState("dashboard");
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({ alunos: [], planos: [], matriculas: [], pagamentos: [], contatos: [] });
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => { if (!loading && !user) navigate({ to: "/login", ...{ replace: true } }); }, [loading, user, navigate]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const loadAll = useCallback(async () => {
    setDataLoading(true); setError("");
    try {
      const [alunos, planos, matriculas, pagamentos, contatos] = await Promise.all([
        base44.entities.Aluno.list("-created_date", 500),
        base44.entities.Plano.list("-created_date", 200),
        base44.entities.Matricula.list("-created_date", 500),
        base44.entities.Pagamento.list("-created_date", 1000),
        base44.entities.Contato.list("-created_date", 500),
      ]);
      setData({ alunos, planos, matriculas, pagamentos, contatos });
    } catch (e) {
      setError("Não foi possível carregar os dados do painel. Tente novamente.");
    } finally { setDataLoading(false); }
  }, []);

  useEffect(() => { if (isAdmin) loadAll(); }, [isAdmin, loadAll]);

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center gap-3 text-muted-foreground" role="status"><Loader2 className="h-5 w-5 animate-spin text-primary" /> Verificando permissões...</div>;
  if (!user) return null;
  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-6 text-center">
        <AlertCircle className="h-10 w-10 text-destructive" />
        <h1 className="text-4xl font-extrabold">ACESSO NEGADO</h1>
        <p className="text-sm text-muted-foreground max-w-sm">Sua conta não possui permissão de administrador ativa. Procure a equipe da FRITZ TRAINER.</p>
        <Link to="/aluno" className={btnPrimary}>Ir para a Área do Aluno</Link>
      </div>
    );
  }

  const nav = [{ k: "dashboard", label: "Dashboard", icon: LayoutDashboard }, ...Object.entries(MODULES).map(([k, m]) => ({ k, label: m.label, icon: m.icon }))];
  const go = (k) => { setSection(k); setOpen(false); };

  return (
    <div className="flex min-h-[80vh] bg-muted relative">
      {open && <div className="fixed inset-0 bg-foreground/60 z-40 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}
      <aside className={`fixed lg:static z-50 top-0 left-0 h-full lg:h-auto w-64 bg-foreground text-background p-5 transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="flex items-center justify-between lg:hidden mb-4">
          <span className="font-display text-2xl font-extrabold">PAINEL</span>
          <button onClick={() => setOpen(false)} aria-label="Fechar menu"><X className="h-5 w-5" /></button>
        </div>
        <p className="hidden lg:block font-display text-2xl font-extrabold text-primary mb-6">PAINEL ADMIN</p>
        <nav className="space-y-1">
          {nav.map((n) => (
            <button key={n.k} onClick={() => go(n.k)} className={`w-full flex items-center gap-3 px-3 py-3 text-sm font-semibold transition-colors ${section === n.k ? "bg-primary text-primary-foreground" : "text-background/80 hover:bg-background/10"}`}>
              <n.icon className="h-4 w-4" /> {n.label}
            </button>
          ))}
        </nav>
        <div className="mt-8 pt-4 border-t border-background/20 space-y-1">
          <Link to="/aluno" className="flex items-center gap-3 px-3 py-2 text-sm text-background/80 hover:text-primary"><User className="h-4 w-4" /> Área do aluno</Link>
          <Link to="/" className="flex items-center gap-3 px-3 py-2 text-sm text-background/80 hover:text-primary"><Home className="h-4 w-4" /> Ver site</Link>
          <button onClick={() => base44.auth.logout("/")} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-background/80 hover:text-primary"><LogOut className="h-4 w-4" /> Sair</button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 p-4 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => setOpen(true)} className="lg:hidden border border-border bg-background p-2" aria-label="Abrir menu do painel"><Menu className="h-5 w-5" /></button>
          <h1 className="text-4xl sm:text-5xl font-extrabold">{section === "dashboard" ? "DASHBOARD" : MODULES[section].label}</h1>
        </div>
        {error && <p className="flex items-center gap-2 text-sm text-destructive mb-4" role="alert"><AlertCircle className="h-4 w-4" />{error}</p>}
        {dataLoading ? (
          <div className="flex items-center gap-3 text-muted-foreground py-10" role="status"><Loader2 className="h-5 w-5 animate-spin text-primary" /> Carregando dados...</div>
        ) : section === "dashboard" ? (
          <Dashboard data={data} />
        ) : (
          <Crud key={section} modKey={section} data={data} reload={loadAll} setSection={setSection} />
        )}
      </div>
    </div>
  );
}

function Dashboard({ data }) {
  const mesAtual = new Date().toISOString().slice(0, 7);
  const receita = data.pagamentos.filter((p) => String(p.data_pagamento || "").startsWith(mesAtual)).reduce((s, p) => s + Number(p.valor || 0), 0);
  const hoje = today();
  const vencidas = data.matriculas.filter((m) => m.status === "vencida" || (m.status === "ativa" && m.data_vencimento && m.data_vencimento < hoje)).length;
  const ativas = data.matriculas.filter((m) => m.status === "ativa" && !(m.data_vencimento && m.data_vencimento < hoje)).length;
  const cards = [
    { l: "Alunos ativos", v: data.alunos.filter((a) => a.status !== "inativo").length, icon: Users },
    { l: "Matrículas ativas", v: ativas, icon: ClipboardList },
    { l: "Matrículas vencidas", v: vencidas, icon: AlertCircle },
    { l: "Receita do mês", v: money(receita), icon: Wallet },
  ];
  return (
    <div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.l} className="bg-card border border-border p-6 hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.3)] transition-all duration-500">
            <c.icon className="h-6 w-6 text-primary" />
            <p className="mt-4 font-display text-5xl font-extrabold text-foreground">{c.v}</p>
            <p className="mt-1 text-[11px] font-bold tracking-[0.2em] uppercase text-muted-foreground">{c.l}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">Novos leads aguardando contato: <strong className="text-foreground">{data.contatos.filter((c) => c.status === "novo").length}</strong></p>
    </div>
  );
}

function Crud({ modKey, data, reload, setSection }) {
  const mod = MODULES[modKey];
  const [rows, setRows] = useState(data[modKey]);
  const [q, setQ] = useState("");
  const [flt, setFlt] = useState("");
  const [edit, setEdit] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const E = base44.entities[mod.entity];

  useEffect(() => setRows(data[modKey]), [data, modKey]);

  const refLabel = (ref, id) => {
    if (ref === "alunos") return data.alunos.find((a) => a.id === id)?.nome || "—";
    if (ref === "planos") return data.planos.find((p) => p.id === id)?.nome || "—";
    if (ref === "matriculas") {
      const m = data.matriculas.find((x) => x.id === id);
      if (!m) return "—";
      return `${data.alunos.find((a) => a.id === m.aluno_id)?.nome || "?"} · ${data.planos.find((p) => p.id === m.plano_id)?.nome || "?"}`;
    }
    return id;
  };
  const display = (f, row) => {
    const v = row[f];
    const def = mod.fields.find((x) => x.k === f);
    if (def?.type === "ref") return refLabel(def.ref, v);
    if (f === "preco" || f === "valor") return money(v);
    if (f.startsWith("data_")) return dt(v);
    if (typeof v === "boolean") return v ? "Sim" : "Não";
    return v ?? "—";
  };

  const list = useMemo(() => rows.filter((r) => {
    const text = mod.cols.map((c) => String(display(c, r))).join(" ").toLowerCase();
    const okQ = !q || text.includes(q.toLowerCase());
    const okF = !flt || String(r[mod.filter.k]) === flt;
    return okQ && okF;
  }), [rows, q, flt]);

  const openNew = () => {
    const init = {};
    mod.fields.forEach((f) => { init[f.k] = f.def ?? ""; });
    setForm(init); setErr(""); setEdit("new");
  };
  const openEdit = (r) => {
    const init = {};
    mod.fields.forEach((f) => { init[f.k] = f.bool ? String(r[f.k] ?? true) : (r[f.k] ?? ""); });
    setForm(init); setErr(""); setEdit(r);
  };

  const save = async (e) => {
    e.preventDefault();
    for (const f of mod.fields) if (f.req && !String(form[f.k]).trim()) return setErr(`Preencha o campo "${f.l}".`);
    const payload = {};
    mod.fields.forEach((f) => {
      let v = form[f.k];
      if (f.type === "number") v = v === "" ? null : Number(v);
      if (f.bool) v = v === true || v === "true";
      payload[f.k] = v;
    });
    if (modKey === "matriculas" && !payload.data_vencimento) {
      const pl = data.planos.find((p) => p.id === payload.plano_id);
      payload.data_vencimento = addDays(payload.data_inicio || today(), pl?.duracao_dias || 30);
    }
    setSaving(true); setErr("");
    try {
      if (edit === "new") await E.create(payload); else await E.update(edit.id, payload);
      setEdit(null); await reload();
    } catch (e2) { setErr("Não foi possível salvar. Tente novamente."); }
    finally { setSaving(false); }
  };

  const remove = async (r) => {
    if (!window.confirm("Tem certeza que deseja excluir este registro? Esta ação não pode ser desfeita.")) return;
    try { await E.delete(r.id); await reload(); } catch (e) { setErr("Não foi possível excluir o registro."); }
  };

  const converter = async (lead) => {
    try {
      await base44.entities.Aluno.create({ nome: lead.nome, telefone: lead.telefone, status: "ativo", observacoes: `Convertido de lead (${lead.interesse || "sem interesse informado"})` });
      await base44.entities.Contato.update(lead.id, { status: "convertido" });
      await reload();
    } catch (e) { setErr("Não foi possível converter o lead em aluno."); }
  };

  const refOptions = (ref) => {
    if (ref === "alunos") return data.alunos.map((a) => ({ v: a.id, l: a.nome }));
    if (ref === "planos") return data.planos.map((p) => ({ v: p.id, l: `${p.nome} — ${money(p.preco)}` }));
    return data.matriculas.map((m) => ({ v: m.id, l: refLabel("matriculas", m.id) }));
  };

  return (
    <div>
      <div className="flex flex-wrap gap-3 items-center mb-4">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar..." className={`${inputCls} pl-9`} />
        </div>
        <select value={flt} onChange={(e) => setFlt(e.target.value)} className={`${inputCls} w-auto`}>
          <option value="">Todos ({mod.filter.k})</option>
          {mod.filter.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <button onClick={openNew} className={btnPrimary}><Plus className="h-4 w-4" /> Novo</button>
      </div>
      {err && !edit && <p className="flex items-center gap-2 text-sm text-destructive mb-3" role="alert"><AlertCircle className="h-4 w-4" />{err}</p>}

      <div className="bg-card border border-border table-scroll">
        <table className="w-full text-sm min-w-[640px]">
          <thead><tr className="text-left text-[11px] uppercase tracking-[0.15em] text-muted-foreground border-b border-border">
            {mod.cols.map((c) => <th key={c} className="p-3">{c.replace(/_/g, " ").replace(" id", "")}</th>)}<th className="p-3 text-right">Ações</th>
          </tr></thead>
          <tbody>
            {list.length === 0 && <tr><td colSpan={mod.cols.length + 1} className="p-8 text-center text-muted-foreground">Nenhum registro encontrado.</td></tr>}
            {list.map((r) => (
              <tr key={r.id} className="border-b border-border hover:bg-secondary transition-colors">
                {mod.cols.map((c) => <td key={c} className="p-3 text-foreground">{String(display(c, r))}</td>)}
                <td className="p-3">
                  <div className="flex justify-end gap-2 flex-wrap">
                    {(modKey === "contatos" || modKey === "alunos") && r.telefone && (
                      <a href={wa(r.telefone)} target="_blank" rel="noopener noreferrer" className={btnGhost} title="Abrir WhatsApp"><MessageCircle className="h-3 w-3 text-primary" /> WhatsApp</a>
                    )}
                    {modKey === "contatos" && r.status !== "convertido" && (
                      <button onClick={() => converter(r)} className={btnGhost}><UserPlus className="h-3 w-3 text-primary" /> Converter</button>
                    )}
                    <button onClick={() => openEdit(r)} className={btnGhost} aria-label="Editar"><Pencil className="h-3 w-3" /></button>
                    <button onClick={() => remove(r)} className={`${btnGhost} text-destructive`} aria-label="Excluir"><Trash2 className="h-3 w-3" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {edit && (
        <div className="fixed inset-0 z-[60] bg-foreground/70 flex items-start justify-center overflow-y-auto p-4" onClick={() => setEdit(null)}>
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="bg-card text-card-foreground w-full max-w-lg p-6 my-8 border border-border space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-extrabold">{edit === "new" ? "NOVO REGISTRO" : "EDITAR REGISTRO"}</h2>
              <button type="button" onClick={() => setEdit(null)} aria-label="Fechar"><X className="h-5 w-5" /></button>
            </div>
            {mod.fields.map((f) => (
              <div key={f.k}>
                <label className="block text-[11px] font-bold tracking-[0.2em] uppercase text-foreground mb-1">{f.l}{f.req && " *"}</label>
                {f.type === "textarea" ? (
                  <textarea rows={3} className={inputCls} value={form[f.k] ?? ""} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })} />
                ) : f.type === "select" ? (
                  <select className={inputCls} value={form[f.k] ?? ""} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}>
                    {f.options.map((o) => <option key={o} value={o}>{f.bool ? (o === "true" ? "Sim" : "Não") : o}</option>)}
                  </select>
                ) : f.type === "ref" ? (
                  <select className={inputCls} value={form[f.k] ?? ""} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}>
                    <option value="">Selecione...</option>
                    {refOptions(f.ref).map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
                  </select>
                ) : (
                  <input type={f.type || "text"} step={f.type === "number" ? "0.01" : undefined} className={inputCls} value={form[f.k] ?? ""} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })} />
                )}
              </div>
            ))}
            {err && <p className="flex items-center gap-2 text-sm text-destructive" role="alert"><AlertCircle className="h-4 w-4" />{err}</p>}
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setEdit(null)} className={btnGhost}>Cancelar</button>
              <button type="submit" disabled={saving} className={`${btnPrimary} disabled:opacity-60`}>{saving ? "Salvando..." : "Salvar"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}