import { createFileRoute, Link } from "@tanstack/react-router";
import { BookCatalog, BookForm, useVisibleBooks } from "@/components/books";
import { LoansTable } from "@/components/loans";
import { MetricCards } from "@/components/metrics";
import { SearchNote } from "@/components/ui";
import { useEdu } from "@/lib/edu-store";
import { useGreeting, useLongDate } from "@/lib/use-today";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Dashboard · EduLivros" }] }),
  component: DashboardPage,
});

function DashboardPage() {
  const { settings } = useEdu();
  const greeting = useGreeting();
  const dateLabel = useLongDate();
  const books = useVisibleBooks();
  const first = settings.owner.split(" ")[0] || settings.owner;

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-sm text-muted">{dateLabel}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
          {greeting}, {first}
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Acompanhe o acervo, os alunos e as distribuições de {settings.orgName}.
        </p>
      </header>

      <SearchNote />
      <MetricCards />

      <div className="grid items-start gap-5 xl:grid-cols-5">
        <div className="min-w-0 xl:col-span-3">
          <LoansTable limit={5} dense title="Distribuições recentes" />
          <div className="mt-3 text-right">
            <Link to="/distribuicao" className="text-sm font-medium text-primary">
              Ver todas as distribuições
            </Link>
          </div>
        </div>
        <div className="xl:sticky xl:top-24 xl:col-span-2">
          <BookForm />
        </div>
      </div>

      <BookCatalog
        books={books}
        title="Catálogo"
        action={
          <Link to="/livros" className="text-sm font-medium text-primary">
            Abrir catálogo
          </Link>
        }
      />
    </div>
  );
}
