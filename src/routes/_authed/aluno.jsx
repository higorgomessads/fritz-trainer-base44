import { createFileRoute } from "@tanstack/react-router";
import AlunoView from "@/components/AlunoView";

export const Route = createFileRoute("/_authed/aluno")({
  component: AlunoView,
  head: () => ({ meta: [{ title: "Área do aluno | FRITZ TRAINER" }] }),
});