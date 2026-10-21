import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { useEdu } from "@/lib/edu-store";
import type { LoanStatus } from "@/lib/model";
import { cn } from "@/lib/utils";

const control =
  "h-11 w-full rounded-control border border-line bg-surface px-3 text-sm text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25";

export function Field({
  label,
  children,
  error,
  hint,
}: {
  label: string;
  children: ReactNode;
  error?: string;
  hint?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-ink">{label}</span>
      {children}
      {error ? (
        <span className="text-sm text-danger">{error}</span>
      ) : hint ? (
        <span className="text-sm text-muted">{hint}</span>
      ) : null}
    </label>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(control, props.className)} />;
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className={cn(control, "appearance-none pr-10", props.className)} />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M4 6.5 8 10.5 12 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
    </div>
  );
}

export function PrimaryButton({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex h-11 items-center justify-center rounded-control bg-primary px-4 text-sm font-medium text-on-primary transition-colors duration-150 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function QuietButton({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex h-11 items-center justify-center rounded-control border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors duration-150 hover:bg-paper disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function PageIntro({
  title,
  lede,
  extra,
}: {
  title: string;
  lede: string;
  extra?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">{lede}</p>
      </div>
      {extra}
    </header>
  );
}

export function SectionTitle({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-lg font-semibold tracking-tight text-ink">{title}</h2>
      {action}
    </div>
  );
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-panel border border-line bg-surface p-5 shadow-card", className)}>
      {children}
    </section>
  );
}

export function StatusBadge({ status }: { status: LoanStatus }) {
  const tone = {
    Ativo: "bg-primary-soft text-primary-ink",
    Atrasado: "bg-danger-soft text-danger",
    Devolvido: "bg-ok-soft text-ok",
  }[status];
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium", tone)}>
      {status}
    </span>
  );
}

export function StockBadge({ available }: { available: number }) {
  if (available <= 0) {
    return (
      <span className="inline-flex items-center rounded-full bg-danger-soft px-2.5 py-1 text-xs font-medium text-danger">
        Esgotado
      </span>
    );
  }
  if (available <= 2) {
    return (
      <span className="inline-flex items-center rounded-full bg-warn-soft px-2.5 py-1 text-xs font-medium text-warn">
        Estoque baixo
      </span>
    );
  }
  return null;
}

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-panel border border-dashed border-line px-6 py-12 text-center">
      <p className="font-medium text-ink">{title}</p>
      <p className="mt-1 text-sm text-muted">{detail}</p>
    </div>
  );
}

export function SearchNote() {
  const { query, setQuery } = useQueryNote();
  if (!query.trim()) return null;
  return (
    <p className="mb-4 text-sm text-muted">
      Resultados para “{query.trim()}”.{" "}
      <button type="button" className="font-medium text-primary" onClick={() => setQuery("")}>
        Limpar busca
      </button>
    </p>
  );
}

function useQueryNote() {
  const { query, setQuery } = useEdu();
  return { query, setQuery };
}
