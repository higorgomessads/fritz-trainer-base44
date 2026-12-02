import { useEffect, useState, useCallback } from "react";
import { base44 } from "@/api/base44Client";

// Retorna { user, aluno, isAdmin, loading }
// - user: usuário autenticado (ou null)
// - isAdmin: true somente se existir registro em Admin com ativo = true para o e-mail/user_id
export default function useAuth() {
  const [state, setState] = useState({ user: null, aluno: null, isAdmin: false, loading: true });

  const load = useCallback(async () => {
    try {
      const user = await base44.auth.me();
      if (!user) {
        setState({ user: null, aluno: null, isAdmin: false, loading: false });
        return;
      }
      let isAdmin = false;
      try {
        const byEmail = await base44.entities.Admin.filter({ email: user.email }, "-created_date", 5);
        isAdmin = (byEmail || []).some((a) => a.ativo === true);
      } catch (e) {
        isAdmin = false;
      }
      let aluno = null;
      try {
        const mine = await base44.entities.Aluno.filter({ email: user.email }, "-created_date", 1);
        aluno = mine && mine[0] ? mine[0] : null;
        if (!aluno && !isAdmin) {
          aluno = await base44.entities.Aluno.create({
            user_id: user.id,
            nome: user.full_name || user.email,
            email: user.email,
            telefone: "",
            status: "ativo",
          });
        }
      } catch (e) {
        aluno = null;
      }
      setState({ user, aluno, isAdmin, loading: false });
    } catch (e) {
      setState({ user: null, aluno: null, isAdmin: false, loading: false });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, reload: load };
}