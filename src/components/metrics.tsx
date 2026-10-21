import { Link } from "@tanstack/react-router";
import { useEdu } from "@/lib/edu-store";
import { loanStatus } from "@/lib/model";
import { useToday } from "@/lib/use-today";

export function MetricCards() {
  const { books, students, institutions, loans } = useEdu();
  const today = useToday();
  const copies = books.reduce((sum, book) => sum + book.quantity, 0);
  const openLoans = loans.filter((loan) => !loan.returned);
  const overdue = openLoans.filter((loan) => loanStatus(loan, today) === "Atrasado").length;
  const schools = institutions.filter((item) => item.kind === "Escola").length;
  const universities = institutions.length - schools;

  const cards = [
    {
      to: "/livros" as const,
      label: "Total de livros",
      value: copies.toLocaleString("pt-BR"),
      detail: `${books.length} títulos no catálogo`,
    },
    {
      to: "/alunos" as const,
      label: "Alunos cadastrados",
      value: students.length.toLocaleString("pt-BR"),
      detail: "Vinculados às instituições da rede",
    },
    {
      to: "/distribuicao" as const,
      label: "Empréstimos ativos",
      value: openLoans.length.toLocaleString("pt-BR"),
      detail: overdue === 1 ? "1 devolução atrasada" : `${overdue} devoluções atrasadas`,
    },
    {
      to: "/instituicoes" as const,
      label: "Instituições",
      value: institutions.length.toLocaleString("pt-BR"),
      detail: `${schools} escolas · ${universities} universidades`,
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {cards.map((card) => (
        <Link
          key={card.label}
          to={card.to}
          className="rounded-panel border border-line bg-surface p-4 shadow-card transition-colors duration-150 hover:border-primary/30 sm:p-5"
        >
          <p className="text-sm text-muted">{card.label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-ink">{card.value}</p>
          <p className="mt-2 text-sm text-muted">{card.detail}</p>
        </Link>
      ))}
    </section>
  );
}
