import { createFileRoute } from "@tanstack/react-router";
import { LoanForm, LoansTable } from "@/components/loans";
import { PageIntro, SearchNote } from "@/components/ui";

export const Route = createFileRoute("/distribuicao")({
  head: () => ({ meta: [{ title: "Distribuição · EduLivros" }] }),
  component: DistribuicaoPage,
});

function DistribuicaoPage() {
  return (
    <div>
      <PageIntro
        title="Distribuição"
        lede="Registre retiradas e marque a devolução quando o exemplar voltar ao acervo."
      />
      <SearchNote />
      <div className="grid items-start gap-5 xl:grid-cols-5">
        <div className="min-w-0 xl:col-span-3">
          <LoansTable filterable title="Movimentação" />
        </div>
        <div className="xl:sticky xl:top-24 xl:col-span-2">
          <LoanForm />
        </div>
      </div>
    </div>
  );
}
