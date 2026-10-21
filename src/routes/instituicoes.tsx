import { createFileRoute } from "@tanstack/react-router";
import { InstitutionBoard, InstitutionForm } from "@/components/people";
import { PageIntro, SearchNote } from "@/components/ui";

export const Route = createFileRoute("/instituicoes")({
  head: () => ({ meta: [{ title: "Instituições · EduLivros" }] }),
  component: InstituicoesPage,
});

function InstituicoesPage() {
  return (
    <div>
      <PageIntro
        title="Instituições"
        lede="Escolas e universidades que fazem parte da distribuição de livros."
      />
      <SearchNote />
      <div className="grid items-start gap-5 xl:grid-cols-5">
        <div className="min-w-0 xl:col-span-3">
          <InstitutionBoard />
        </div>
        <div className="xl:col-span-2">
          <InstitutionForm />
        </div>
      </div>
    </div>
  );
}
