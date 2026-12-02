import { createFileRoute } from "@tanstack/react-router";
import AdminView from "@/components/AdminView";

export const Route = createFileRoute("/_authed/admin")({
  component: AdminView,
  head: () => ({ meta: [{ title: "Painel administrativo | FRITZ TRAINER" }] }),
});