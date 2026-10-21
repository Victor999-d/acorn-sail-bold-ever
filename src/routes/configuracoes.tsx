import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Field, PageIntro, Panel, PrimaryButton, QuietButton, TextInput } from "@/components/ui";
import { useEdu } from "@/lib/edu-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/configuracoes")({
  head: () => ({ meta: [{ title: "Configurações · EduLivros" }] }),
  component: ConfigPage,
});

function ConfigPage() {
  const { settings, updateSettings, reset } = useEdu();
  const [saved, setSaved] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5">
      <PageIntro
        title="Configurações"
        lede="Dados da coordenação e alertas do acervo. Os registros ficam salvos neste navegador."
      />

      <Panel>
        <h2 className="text-lg font-semibold tracking-tight">Organização</h2>
        <form
          className="mt-5 flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setSaved("Alterações guardadas.");
          }}
        >
          <Field label="Nome da rede">
            <TextInput
              value={settings.orgName}
              onChange={(event) => {
                updateSettings({ orgName: event.target.value });
                setSaved("");
              }}
            />
          </Field>
          <Field label="Responsável">
            <TextInput
              value={settings.owner}
              onChange={(event) => {
                updateSettings({ owner: event.target.value });
                setSaved("");
              }}
            />
          </Field>
          <Field label="E-mail">
            <TextInput
              type="email"
              value={settings.email}
              onChange={(event) => {
                updateSettings({ email: event.target.value });
                setSaved("");
              }}
            />
          </Field>
          {saved ? (
            <p role="status" className="text-sm text-ok">
              {saved}
            </p>
          ) : null}
          <PrimaryButton type="submit" className="self-start">
            Guardar
          </PrimaryButton>
        </form>
      </Panel>

      <Panel>
        <h2 className="text-lg font-semibold tracking-tight">Aparência</h2>
        <p className="mt-1 text-sm text-muted">O modo escolhido fica guardado neste navegador.</p>
        <div className="mt-4 grid grid-cols-2 gap-3" role="group" aria-label="Tema">
          {(
            [
              ["light", "Claro"],
              ["dark", "Escuro"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={settings.theme === value}
              onClick={() => updateSettings({ theme: value })}
              className={cn(
                "h-11 rounded-control border text-sm font-medium transition-colors duration-150",
                settings.theme === value
                  ? "border-primary bg-primary-soft text-primary-ink"
                  : "border-line bg-surface text-muted hover:text-ink",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </Panel>

      <Panel>
        <h2 className="text-lg font-semibold tracking-tight">Alertas</h2>
        <div className="mt-4 flex flex-col gap-4">
          <Toggle
            label="Devoluções atrasadas"
            detail="Mostra no sino os empréstimos além da data prevista."
            checked={settings.notifyOverdue}
            onChange={(notifyOverdue) => updateSettings({ notifyOverdue })}
          />
          <Toggle
            label="Estoque baixo"
            detail="Avisa quando um título tem dois exemplares ou menos."
            checked={settings.notifyStock}
            onChange={(notifyStock) => updateSettings({ notifyStock })}
          />
        </div>
      </Panel>

      <Panel>
        <h2 className="text-lg font-semibold tracking-tight">Dados de demonstração</h2>
        <p className="mt-1 text-sm text-muted">
          Restaura o catálogo, os alunos e as distribuições iniciais desta rede.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {confirmReset ? (
            <>
              <PrimaryButton
                type="button"
                onClick={() => {
                  reset();
                  setConfirmReset(false);
                }}
              >
                Confirmar reposição
              </PrimaryButton>
              <QuietButton type="button" onClick={() => setConfirmReset(false)}>
                Cancelar
              </QuietButton>
            </>
          ) : (
            <QuietButton type="button" onClick={() => setConfirmReset(true)}>
              Restaurar dados iniciais
            </QuietButton>
          )}
        </div>
      </Panel>
    </div>
  );
}

function Toggle({
  label,
  detail,
  checked,
  onChange,
}: {
  label: string;
  detail: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-sm text-muted">{detail}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition-colors duration-150",
          checked ? "bg-primary" : "bg-line",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-6 rounded-full bg-surface shadow-card transition-transform duration-150",
            checked && "translate-x-5",
          )}
        />
      </button>
    </div>
  );
}
