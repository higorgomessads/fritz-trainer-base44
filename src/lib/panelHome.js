import { base44 } from "@/api/base44Client";

// Destino depois de entrar/cadastrar: painel admin para admin ativo, senão área do aluno.
export async function panelHome() {
  try {
    const user = await base44.auth.me();
    const admins = await base44.entities.Admin.filter({ email: user.email }, "-created_date", 5);
    const isAdmin = (admins || []).some((a) => a.ativo === true);
    return isAdmin ? "/admin" : "/aluno";
  } catch {
    return "/aluno";
  }
}

// Mantém a página pedida (?returnTo=) quando existe; senão manda para o painel do usuário.
export async function afterAuthPath(returnTo) {
  if (returnTo && returnTo !== "/") return returnTo;
  return panelHome();
}