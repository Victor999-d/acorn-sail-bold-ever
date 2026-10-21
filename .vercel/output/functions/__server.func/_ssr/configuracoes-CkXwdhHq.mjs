import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as cn, o as useEdu } from "./router-DtOsU2dY.mjs";
import { a as PrimaryButton, f as TextInput, i as Panel, n as Field, o as QuietButton, r as PageIntro } from "./ui-Bku45QrP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/configuracoes-CkXwdhHq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ConfigPage() {
	const { settings, updateSettings, reset } = useEdu();
	const [saved, setSaved] = (0, import_react.useState)("");
	const [confirmReset, setConfirmReset] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-3xl flex-col gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
				title: "Configurações",
				lede: "Dados da coordenação e alertas do acervo. Os registros ficam salvos neste navegador."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold tracking-tight",
				children: "Organização"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-5 flex flex-col gap-4",
				onSubmit: (event) => {
					event.preventDefault();
					setSaved("Alterações guardadas.");
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Nome da rede",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: settings.orgName,
							onChange: (event) => {
								updateSettings({ orgName: event.target.value });
								setSaved("");
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Responsável",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: settings.owner,
							onChange: (event) => {
								updateSettings({ owner: event.target.value });
								setSaved("");
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "E-mail",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							type: "email",
							value: settings.email,
							onChange: (event) => {
								updateSettings({ email: event.target.value });
								setSaved("");
							}
						})
					}),
					saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						className: "text-sm text-ok",
						children: saved
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
						type: "submit",
						className: "self-start",
						children: "Guardar"
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold tracking-tight",
					children: "Aparência"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "O modo escolhido fica guardado neste navegador."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-2 gap-3",
					role: "group",
					"aria-label": "Tema",
					children: [["light", "Claro"], ["dark", "Escuro"]].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": settings.theme === value,
						onClick: () => updateSettings({ theme: value }),
						className: cn("h-11 rounded-control border text-sm font-medium transition-colors duration-150", settings.theme === value ? "border-primary bg-primary-soft text-primary-ink" : "border-line bg-surface text-muted hover:text-ink"),
						children: label
					}, value))
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold tracking-tight",
				children: "Alertas"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-col gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
					label: "Devoluções atrasadas",
					detail: "Mostra no sino os empréstimos além da data prevista.",
					checked: settings.notifyOverdue,
					onChange: (notifyOverdue) => updateSettings({ notifyOverdue })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
					label: "Estoque baixo",
					detail: "Avisa quando um título tem dois exemplares ou menos.",
					checked: settings.notifyStock,
					onChange: (notifyStock) => updateSettings({ notifyStock })
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold tracking-tight",
					children: "Dados de demonstração"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Restaura o catálogo, os alunos e as distribuições iniciais desta rede."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-wrap gap-3",
					children: confirmReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
						type: "button",
						onClick: () => {
							reset();
							setConfirmReset(false);
						},
						children: "Confirmar reposição"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuietButton, {
						type: "button",
						onClick: () => setConfirmReset(false),
						children: "Cancelar"
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuietButton, {
						type: "button",
						onClick: () => setConfirmReset(true),
						children: "Restaurar dados iniciais"
					})
				})
			] })
		]
	});
}
function Toggle({ label, detail, checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: detail
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			role: "switch",
			"aria-checked": checked,
			"aria-label": label,
			onClick: () => onChange(!checked),
			className: cn("relative h-7 w-12 shrink-0 rounded-full transition-colors duration-150", checked ? "bg-primary" : "bg-line"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("absolute top-0.5 left-0.5 size-6 rounded-full bg-surface shadow-card transition-transform duration-150", checked && "translate-x-5") })
		})]
	});
}
//#endregion
export { ConfigPage as component };
