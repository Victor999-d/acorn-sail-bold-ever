import { createFileRoute } from "@tanstack/react-router";
import { StudentForm, StudentTable } from "@/components/people";
import { PageIntro, SearchNote } from "@/components/ui";

export const Route = createFileRoute("/alunos")({
  head: () => ({ meta: [{ title: "Alunos · EduLivros" }] }),
  component: AlunosPage,
});

function AlunosPage() {
  return (
    <div>
      <PageIntro title="Alunos" lede="Estudantes autorizados a retirar livros nas instituições da rede." />
      <SearchNote />
      <div className="grid items-start gap-5 xl:grid-cols-5">
        <div className="min-w-0 xl:col-span-3">
          <StudentTable />
        </div>
        <div className="xl:col-span-2">
          <StudentForm />
        </div>
      </div>
    </div>
  );
}
