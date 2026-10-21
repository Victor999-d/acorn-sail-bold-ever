import { useState, type FormEvent } from "react";
import { EmptyState, Field, Panel, PrimaryButton, SectionTitle, SelectInput, StatusBadge, TextInput } from "@/components/ui";
import { useEdu } from "@/lib/edu-store";
import {
  availableCopies,
  formatDate,
  loanStatus,
  matchesQuery,
  type FieldErrors,
  type LoanStatus,
} from "@/lib/model";
import { useToday } from "@/lib/use-today";

const FILTERS = ["Todos", "Em aberto", "Atrasados", "Devolvidos"] as const;
type Filter = (typeof FILTERS)[number];

export function LoansTable({
  limit,
  filterable = false,
  dense = false,
  title = "Distribuições recentes",
}: {
  limit?: number;
  filterable?: boolean;
  dense?: boolean;
  title?: string;
}) {
  const { loans, books, students, institutions, query, returnLoan } = useEdu();
  const today = useToday();
  const [filter, setFilter] = useState<Filter>("Todos");

  const rows = loans
    .map((loan) => {
      const book = books.find((item) => item.id === loan.bookId);
      const student = students.find((item) => item.id === loan.studentId);
      const institution = institutions.find((item) => item.id === student?.institutionId);
      const status = loanStatus(loan, today);
      return { loan, book, student, institution, status };
    })
    .filter((row) => row.book && row.student)
    .filter((row) => {
      const blob = `${row.book?.title} ${row.student?.name} ${row.institution?.name}`;
      return matchesQuery(blob, query);
    })
    .filter((row) => {
      if (!filterable || filter === "Todos") return true;
      if (filter === "Devolvidos") return row.status === "Devolvido";
      if (filter === "Atrasados") return row.status === "Atrasado";
      return row.status !== "Devolvido";
    })
    .sort((a, b) => (a.loan.date < b.loan.date ? 1 : a.loan.date > b.loan.date ? -1 : 0));

  const visible = typeof limit === "number" ? rows.slice(0, limit) : rows;

  return (
    <section className="min-w-0">
      <SectionTitle
        title={title}
        action={
          filterable ? (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar distribuições">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                  className={
                    filter === item
                      ? "h-11 rounded-full bg-primary-soft px-3 text-sm font-medium text-primary-ink"
                      : "h-11 rounded-full px-3 text-sm font-medium text-muted hover:bg-paper"
                  }
                >
                  {item}
                </button>
              ))}
            </div>
          ) : null
        }
      />
      <div className="overflow-hidden rounded-panel border border-line bg-surface shadow-card">
        {visible.length === 0 ? (
          <div className="p-2">
            <EmptyState title="Nenhuma distribuição" detail="Os empréstimos da rede aparecem nesta lista." />
          </div>
        ) : (
          <div className="relative overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">{title}</caption>
              <thead>
                <tr className="border-b border-line text-left text-xs font-medium text-muted">
                  <th className="px-4 py-3 font-medium">Livro</th>
                  <th className="px-4 py-3 font-medium">Aluno</th>
                  {dense ? null : <th className="px-4 py-3 font-medium">Instituição</th>}
                  <th className="px-4 py-3 font-medium">Retirada</th>
                  <th className="px-4 py-3 font-medium">Devolução</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium" aria-label="Ação" />
                </tr>
              </thead>
              <tbody>
                {visible.map((row) => (
                  <tr key={row.loan.id} className="border-b border-line last:border-0">
                    <td className="max-w-xs px-4 py-3 font-medium text-ink">
                      <span className="line-clamp-2">{row.book?.title}</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{row.student?.name}</td>
                    {dense ? null : (
                      <td className="px-4 py-3 whitespace-nowrap text-muted">{row.institution?.name}</td>
                    )}
                    <td className="px-4 py-3 whitespace-nowrap tabular-nums text-muted">{formatDate(row.loan.date)}</td>
                    <td className="px-4 py-3 whitespace-nowrap tabular-nums text-muted">{formatDate(row.loan.due)}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <StatusBadge status={row.status as LoanStatus} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      {row.loan.returned ? (
                        <span className="text-sm text-faint">Concluído</span>
                      ) : (
                        <button
                          type="button"
                          className="h-11 text-sm font-medium text-primary"
                          onClick={() => returnLoan(row.loan.id)}
                        >
                          Devolver
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export function LoanForm() {
  const edu = useEdu();
  const today = useToday();
  const [values, setValues] = useState({ bookId: "", studentId: "", due: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  function set(key: "bookId" | "studentId" | "due", value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setMessage("");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const result = edu.addLoan(values, today);
    if (!result.ok) {
      setErrors(result.errors);
      setMessage("");
      return;
    }
    setErrors({});
    setValues({ bookId: "", studentId: "", due: "" });
    setMessage("Empréstimo registrado.");
  }

  return (
    <Panel>
      <h2 className="text-lg font-semibold tracking-tight">Novo empréstimo</h2>
      <p className="mt-1 text-sm text-muted">Entregue um exemplar a um aluno da rede.</p>
      <form className="mt-5 flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <Field label="Livro" error={errors.bookId}>
          <SelectInput value={values.bookId} onChange={(event) => set("bookId", event.target.value)}>
            <option value="">Selecione</option>
            {edu.books.map((book) => {
              const available = availableCopies(book, edu.loans);
              return (
                <option key={book.id} value={book.id} disabled={available < 1}>
                  {book.title} · {available} disponíveis
                </option>
              );
            })}
          </SelectInput>
        </Field>
        <Field label="Aluno" error={errors.studentId}>
          <SelectInput value={values.studentId} onChange={(event) => set("studentId", event.target.value)}>
            <option value="">Selecione</option>
            {edu.students.map((student) => {
              const school = edu.institutions.find((item) => item.id === student.institutionId);
              return (
                <option key={student.id} value={student.id}>
                  {student.name} · {school?.name ?? "Sem instituição"}
                </option>
              );
            })}
          </SelectInput>
        </Field>
        <Field label="Devolução prevista" error={errors.due}>
          <TextInput type="date" value={values.due} onChange={(event) => set("due", event.target.value)} />
        </Field>
        {message ? (
          <p role="status" className="text-sm text-ok">
            {message}
          </p>
        ) : null}
        <PrimaryButton type="submit">Registrar distribuição</PrimaryButton>
      </form>
    </Panel>
  );
}
