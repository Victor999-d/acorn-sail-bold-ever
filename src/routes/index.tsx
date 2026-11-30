import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, GraduationCap, Landmark, ArrowLeftRight, Sparkles } from "lucide-react";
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
    <div className="flex flex-col gap-7">
      <section className="dashboard-hero relative overflow-hidden rounded-2xl p-6 text-white sm:p-8">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
              <Sparkles className="size-3.5" /> Gestão do acervo escolar · Angola
            </div>
            <p className="text-sm text-white/70">{dateLabel}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{greeting}, {first}.</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">
              Uma visão clara do acervo, dos alunos e das distribuições de {settings.orgName}.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/livros" className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-white/90">
              <BookOpen className="size-4" /> Explorar livros <ArrowUpRight className="size-4" />
            </Link>
            <Link to="/distribuicao" className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 text-sm font-medium text-white transition hover:bg-white/15">
              <ArrowLeftRight className="size-4" /> Distribuições
            </Link>
          </div>
        </div>
      </section>

      <SearchNote />
      <MetricCards />

      <section className="grid items-start gap-5 xl:grid-cols-5">
        <div className="min-w-0 xl:col-span-3">
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Movimentação</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink">Distribuições recentes</h2>
            </div>
            <Link to="/distribuicao" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              Ver todas <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <LoansTable limit={5} dense title="" />
        </div>
        <div className="xl:sticky xl:top-24 xl:col-span-2">
          <BookForm />
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-gradient-to-r from-primary-soft/70 to-surface p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-white text-primary shadow-sm"><GraduationCap className="size-5" /></span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Acervo</p>
            <h2 className="text-xl font-semibold tracking-tight text-ink">Catálogo de livros</h2>
          </div>
          <Link to="/livros" className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            Abrir catálogo <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <BookCatalog books={books} title="" />
      </section>
    </div>
  );
}
