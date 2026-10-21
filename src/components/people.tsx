import { useState, type FormEvent } from "react";
import { EmptyState, Field, Panel, PrimaryButton, SelectInput, TextInput } from "@/components/ui";
import { useEdu } from "@/lib/edu-store";
import { loanStatus, matchesQuery, type FieldErrors } from "@/lib/model";
import { useToday } from "@/lib/use-today";

export function InstitutionBoard() {
  const { institutions, students, loans, query } = useEdu();
  const today = useToday();
  const visible = institutions.filter((item) => matchesQuery(`${item.name} ${item.city} ${item.kind}`, query));

  if (visible.length === 0) {
    return <EmptyState title="Nenhuma instituição" detail="Cadastre uma escola ou universidade da rede." />;
  }

  return (
    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {visible.map((item) => {
        const people = students.filter((student) => student.institutionId === item.id);
        const open = loans.filter((loan) => {
          if (loan.returned) return false;
          return people.some((student) => student.id === loan.studentId);
        }).length;
        const overdue = loans.filter((loan) => {
          if (loanStatus(loan, today) !== "Atrasado") return false;
          return people.some((student) => student.id === loan.studentId);
        }).length;
        return (
          <li key={item.id}>
            <article className="h-full rounded-panel border border-line bg-surface p-5 shadow-card">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold tracking-tight">{item.name}</h2>
                <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-ink">
                  {item.kind}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">
                {item.city}, {item.state}
              </p>
              <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
                <div>
                  <dt className="text-xs text-muted">Alunos</dt>
                  <dd className="mt-1 text-lg font-semibold tabular-nums">{people.length}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Em aberto</dt>
                  <dd className="mt-1 text-lg font-semibold tabular-nums">{open}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Atrasos</dt>
                  <dd className="mt-1 text-lg font-semibold tabular-nums">{overdue}</dd>
                </div>
              </dl>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

export function InstitutionForm() {
  const { addInstitution } = useEdu();
  const [values, setValues] = useState({ name: "", kind: "Escola", city: "", state: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  function set(key: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setMessage("");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const result = addInstitution(values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setValues({ name: "", kind: "Escola", city: "", state: "" });
    setMessage("Instituição adicionada.");
  }

  return (
    <Panel>
      <h2 className="text-lg font-semibold tracking-tight">Nova instituição</h2>
      <p className="mt-1 text-sm text-muted">Escolas e universidades que recebem o acervo.</p>
      <form className="mt-5 flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <Field label="Nome" error={errors.name}>
          <TextInput value={values.name} onChange={(event) => set("name", event.target.value)} autoComplete="off" />
        </Field>
        <Field label="Tipo" error={errors.kind}>
          <SelectInput value={values.kind} onChange={(event) => set("kind", event.target.value)}>
            <option value="Escola">Escola</option>
            <option value="Universidade">Universidade</option>
          </SelectInput>
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Cidade" error={errors.city}>
            <TextInput value={values.city} onChange={(event) => set("city", event.target.value)} autoComplete="off" />
          </Field>
          <Field label="Província" error={errors.state}>
            <TextInput
              value={values.state}
              onChange={(event) => set("state", event.target.value)}
              placeholder="Luanda"
              autoComplete="off"
            />
          </Field>
        </div>
        {message ? (
          <p role="status" className="text-sm text-ok">
            {message}
          </p>
        ) : null}
        <PrimaryButton type="submit">Salvar instituição</PrimaryButton>
      </form>
    </Panel>
  );
}

export function StudentTable() {
  const { students, institutions, loans, query } = useEdu();
  const today = useToday();
  const visible = students.filter((student) => {
    const school = institutions.find((item) => item.id === student.institutionId);
    return matchesQuery(`${student.name} ${student.level} ${school?.name ?? ""}`, query);
  });

  if (visible.length === 0) {
    return <EmptyState title="Nenhum aluno" detail="Cadastre estudantes para liberar empréstimos." />;
  }

  return (
    <div className="overflow-hidden rounded-panel border border-line bg-surface shadow-card">
      <div className="relative overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">Alunos cadastrados</caption>
          <thead>
            <tr className="border-b border-line text-left text-xs font-medium text-muted">
              <th className="px-4 py-3 font-medium">Aluno</th>
              <th className="px-4 py-3 font-medium">Instituição</th>
              <th className="px-4 py-3 font-medium">Classe</th>
              <th className="px-4 py-3 font-medium">Em aberto</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((student) => {
              const school = institutions.find((item) => item.id === student.institutionId);
              const open = loans.filter(
                (loan) => loan.studentId === student.id && loanStatus(loan, today) !== "Devolvido",
              ).length;
              return (
                <tr key={student.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium whitespace-nowrap">{student.name}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-muted">{school?.name ?? "—"}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{student.level}</td>
                  <td className="px-4 py-3 tabular-nums">{open}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function StudentForm() {
  const { addStudent, institutions } = useEdu();
  const [values, setValues] = useState({ name: "", institutionId: institutions[0]?.id ?? "", level: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  function set(key: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setMessage("");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const result = addStudent(values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setValues({ name: "", institutionId: values.institutionId, level: "" });
    setMessage("Aluno cadastrado.");
  }

  return (
    <Panel>
      <h2 className="text-lg font-semibold tracking-tight">Novo aluno</h2>
      <p className="mt-1 text-sm text-muted">O aluno precisa estar ligado a uma instituição.</p>
      <form className="mt-5 flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <Field label="Nome" error={errors.name}>
          <TextInput value={values.name} onChange={(event) => set("name", event.target.value)} autoComplete="off" />
        </Field>
        <Field label="Instituição" error={errors.institutionId}>
          <SelectInput
            value={values.institutionId}
            onChange={(event) => set("institutionId", event.target.value)}
          >
            <option value="">Selecione</option>
            {institutions.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </SelectInput>
        </Field>
        <Field label="Classe ou curso" error={errors.level} hint="Ex.: 11.ª classe, Licenciatura">
          <TextInput value={values.level} onChange={(event) => set("level", event.target.value)} autoComplete="off" />
        </Field>
        {message ? (
          <p role="status" className="text-sm text-ok">
            {message}
          </p>
        ) : null}
        <PrimaryButton type="submit">Cadastrar aluno</PrimaryButton>
      </form>
    </Panel>
  );
}
