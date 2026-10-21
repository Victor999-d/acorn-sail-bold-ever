import { createFileRoute } from "@tanstack/react-router";
import { ReportsCharts } from "@/components/reports-chart";
import { PageIntro } from "@/components/ui";
import { useEdu } from "@/lib/edu-store";
import { loanStatus } from "@/lib/model";
import { useToday } from "@/lib/use-today";

export const Route = createFileRoute("/relatorios")({
  head: () => ({ meta: [{ title: "Relatórios · EduLivros" }] }),
  component: RelatoriosPage,
});

function RelatoriosPage() {
  const { loans, books } = useEdu();
  const today = useToday();
  const returned = loans.filter((loan) => loan.returned).length;
  const overdue = loans.filter((loan) => loanStatus(loan, today) === "Atrasado").length;
  const copies = books.reduce((sum, book) => sum + book.quantity, 0);
  const out = loans.filter((loan) => !loan.returned).length;
  const rate = loans.length === 0 ? 0 : Math.round((returned / loans.length) * 100);

  const stats = [
    { label: "Taxa de devolução", value: `${rate}%`, detail: `${returned} de ${loans.length} empréstimos` },
    { label: "Atrasos em aberto", value: String(overdue), detail: "Exemplares além da data prevista" },
    { label: "Acervo em circulação", value: copies === 0 ? "0%" : `${Math.round((out / copies) * 100)}%`, detail: `${out} exemplares fora da estante` },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageIntro
        title="Relatórios"
        lede="Circulação do acervo entre liceus, institutos e universidades de Angola."
      />
      <section className="grid gap-3 md:grid-cols-3">
        {stats.map((stat) => (
          <article key={stat.label} className="rounded-panel border border-line bg-surface p-5 shadow-card">
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums">{stat.value}</p>
            <p className="mt-2 text-sm text-muted">{stat.detail}</p>
          </article>
        ))}
      </section>
      <ReportsCharts />
    </div>
  );
}
