import { useEffect, useState, type ReactNode } from "react";
import { useEdu } from "@/lib/edu-store";
import { CATEGORIES, loanStatus } from "@/lib/model";
import { useToday } from "@/lib/use-today";

type RechartsModule = typeof import("recharts");

export function ReportsCharts() {
  const { books, loans, students, institutions } = useEdu();
  const today = useToday();
  const [lib, setLib] = useState<RechartsModule | null>(null);

  useEffect(() => {
    let active = true;
    void import("recharts").then((mod) => {
      if (active) setLib(mod);
    });
    return () => {
      active = false;
    };
  }, []);

  const open = loans.filter((loan) => !loan.returned);
  const byCategory = CATEGORIES.map((category) => ({
    name: category,
    total: open.filter((loan) => books.find((book) => book.id === loan.bookId)?.category === category).length,
  }));
  const byInstitution = institutions.map((item) => ({
    name: item.name.length > 22 ? `${item.name.slice(0, 20)}…` : item.name,
    total: open.filter((loan) => {
      const student = students.find((person) => person.id === loan.studentId);
      return student?.institutionId === item.id;
    }).length,
  }));

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <ChartCard title="Empréstimos em aberto por categoria" note="Não inclui devoluções já registradas.">
        <Bars lib={lib} data={byCategory} />
      </ChartCard>
      <ChartCard title="Empréstimos em aberto por instituição" note="Cada exemplar ainda fora do acervo.">
        <Bars lib={lib} data={byInstitution} />
      </ChartCard>
      <p className="sr-only">
        {open.filter((loan) => loanStatus(loan, today) === "Atrasado").length} atrasados hoje.
      </p>
    </div>
  );
}

function ChartCard({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <section className="rounded-panel border border-line bg-surface p-5 shadow-card">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <p className="mt-1 text-sm text-muted">{note}</p>
      <div className="mt-4 h-72">{children}</div>
    </section>
  );
}

function Bars({ lib, data }: { lib: RechartsModule | null; data: { name: string; total: number }[] }) {
  if (!lib) {
    return <div className="h-full rounded-control bg-paper" aria-hidden="true" />;
  }
  const { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } = lib;
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 12, left: 8, bottom: 0 }}>
        <CartesianGrid stroke="var(--color-line)" horizontal={false} />
        <XAxis type="number" allowDecimals={false} tick={{ fill: "var(--color-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis
          type="category"
          dataKey="name"
          width={118}
          tick={{ fill: "var(--color-ink)", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          cursor={{ fill: "var(--color-primary-soft)" }}
          contentStyle={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-line)",
            borderRadius: 12,
            color: "var(--color-ink)",
            fontSize: 13,
          }}
        />
        <Bar dataKey="total" name="Em aberto" fill="var(--color-primary)" radius={[0, 6, 6, 0]} barSize={14} />
      </BarChart>
    </ResponsiveContainer>
  );
}
