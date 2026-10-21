import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as cn, o as useEdu } from "./router-DtOsU2dY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-Bku45QrP.js
var import_jsx_runtime = require_jsx_runtime();
var control = "h-11 w-full rounded-control border border-line bg-surface px-3 text-sm text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25";
function Field({ label, children, error, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1.5 text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium text-ink",
				children: label
			}),
			children,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm text-danger",
				children: error
			}) : hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm text-muted",
				children: hint
			}) : null
		]
	});
}
function TextInput(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		...props,
		className: cn(control, props.className)
	});
}
function SelectInput(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			...props,
			className: cn(control, "appearance-none pr-10", props.className)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				width: "16",
				height: "16",
				viewBox: "0 0 16 16",
				fill: "none",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M4 6.5 8 10.5 12 6.5",
					stroke: "currentColor",
					strokeWidth: "1.5",
					strokeLinecap: "round"
				})
			})
		})]
	});
}
function PrimaryButton({ children, className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...props,
		className: cn("inline-flex h-11 items-center justify-center rounded-control bg-primary px-4 text-sm font-medium text-on-primary transition-colors duration-150 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50", className),
		children
	});
}
function QuietButton({ children, className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...props,
		className: cn("inline-flex h-11 items-center justify-center rounded-control border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors duration-150 hover:bg-paper disabled:cursor-not-allowed disabled:opacity-50", className),
		children
	});
}
function PageIntro({ title, lede, extra }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-2xl font-semibold tracking-tight text-ink",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 max-w-2xl text-sm text-muted",
			children: lede
		})] }), extra]
	});
}
function SectionTitle({ title, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 flex flex-wrap items-center justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg font-semibold tracking-tight text-ink",
			children: title
		}), action]
	});
}
function Panel({ children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: cn("rounded-panel border border-line bg-surface p-5 shadow-card", className),
		children
	});
}
function StatusBadge({ status }) {
	const tone = {
		Ativo: "bg-primary-soft text-primary-ink",
		Atrasado: "bg-danger-soft text-danger",
		Devolvido: "bg-ok-soft text-ok"
	}[status];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium", tone),
		children: status
	});
}
function StockBadge({ available }) {
	if (available <= 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center rounded-full bg-danger-soft px-2.5 py-1 text-xs font-medium text-danger",
		children: "Esgotado"
	});
	if (available <= 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center rounded-full bg-warn-soft px-2.5 py-1 text-xs font-medium text-warn",
		children: "Estoque baixo"
	});
	return null;
}
function EmptyState({ title, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-panel border border-dashed border-line px-6 py-12 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-medium text-ink",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: detail
		})]
	});
}
function SearchNote() {
	const { query, setQuery } = useQueryNote();
	if (!query.trim()) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mb-4 text-sm text-muted",
		children: [
			"Resultados para “",
			query.trim(),
			"”.",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "font-medium text-primary",
				onClick: () => setQuery(""),
				children: "Limpar busca"
			})
		]
	});
}
function useQueryNote() {
	const { query, setQuery } = useEdu();
	return {
		query,
		setQuery
	};
}
//#endregion
export { PrimaryButton as a, SectionTitle as c, StockBadge as d, TextInput as f, Panel as i, SelectInput as l, Field as n, QuietButton as o, PageIntro as r, SearchNote as s, EmptyState as t, StatusBadge as u };
