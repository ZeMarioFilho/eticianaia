import { createFileRoute, redirect } from "@tanstack/react-router";

// Referências agora fazem parte do Plano de Ensino; mantém links antigos funcionando.
export const Route = createFileRoute("/referencias")({
  beforeLoad: () => {
    throw redirect({ to: "/plano-de-ensino", statusCode: 301 });
  },
});
