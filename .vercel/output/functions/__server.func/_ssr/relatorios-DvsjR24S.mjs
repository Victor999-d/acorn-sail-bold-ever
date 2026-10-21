import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useToday, d as loanStatus, o as useEdu, s as CATEGORIES } from "./router-DtOsU2dY.mjs";
import { r as PageIntro } from "./ui-Bku45QrP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/relatorios-DvsjR24S.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReportsCharts() {
	const { books, loans, students, institutions } = useEdu();
	const today = useToday();
	const [lib, setLib] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		import("../_libs/recharts+[...].mjs").then((n) => n.t).then((mod) => {
			if (active) setLib(mod);
		});
		return () => {
			active = false;
		};
	}, []);
	const open = loans.filter((loan) => !loan.returned);
	const byCategory = CATEGORIES.map((category) => ({
		name: category,
		total: open.filter((loan) => books.find((book) => book.id === loan.bookId)?.category === category).length
	}));
	const byInstitution = institutions.map((item) => ({
		name: item.name.length > 22 ? `${item.name.slice(0, 20)}…` : item.name,
		total: open.filter((loan) => {
			return students.find((person) => person.id === loan.studentId)?.institutionId === item.id;
		}).length
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 xl:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCard, {
				title: "Empréstimos em aberto por categoria",
				note: "Não inclui devoluções já registradas.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, {
					lib,
					data: byCategory
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCard, {
				title: "Empréstimos em aberto por instituição",
				note: "Cada exemplar ainda fora do acervo.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, {
					lib,
					data: byInstitution
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "sr-only",
				children: [open.filter((loan) => loanStatus(loan, today) === "Atrasado").length, " atrasados hoje."]
			})
		]
	});
}
function ChartCard({ title, note, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-panel border border-line bg-surface p-5 shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold tracking-tight",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 h-72",
				children
			})
		]
	});
}
function Bars({ lib, data }) {
	if (!lib) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-full rounded-control bg-paper",
		"aria-hidden": "true"
	});
	const { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } = lib;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
		width: "100%",
		height: "100%",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
			data,
			layout: "vertical",
			margin: {
				top: 4,
				right: 12,
				left: 8,
				bottom: 0
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
					stroke: "var(--color-line)",
					horizontal: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					type: "number",
					allowDecimals: false,
					tick: {
						fill: "var(--color-muted)",
						fontSize: 12
					},
					axisLine: false,
					tickLine: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
					type: "category",
					dataKey: "name",
					width: 118,
					tick: {
						fill: "var(--color-ink)",
						fontSize: 12
					},
					axisLine: false,
					tickLine: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
					cursor: { fill: "var(--color-primary-soft)" },
					contentStyle: {
						background: "var(--color-surface)",
						border: "1px solid var(--color-line)",
						borderRadius: 12,
						color: "var(--color-ink)",
						fontSize: 13
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
					dataKey: "total",
					name: "Em aberto",
					fill: "var(--color-primary)",
					radius: [
						0,
						6,
						6,
						0
					],
					barSize: 14
				})
			]
		})
	});
}
function RelatoriosPage() {
	const { loans, books } = useEdu();
	const today = useToday();
	const returned = loans.filter((loan) => loan.returned).length;
	const overdue = loans.filter((loan) => loanStatus(loan, today) === "Atrasado").length;
	const copies = books.reduce((sum, book) => sum + book.quantity, 0);
	const out = loans.filter((loan) => !loan.returned).length;
	const stats = [
		{
			label: "Taxa de devolução",
			value: `${loans.length === 0 ? 0 : Math.round(returned / loans.length * 100)}%`,
			detail: `${returned} de ${loans.length} empréstimos`
		},
		{
			label: "Atrasos em aberto",
			value: String(overdue),
			detail: "Exemplares além da data prevista"
		},
		{
			label: "Acervo em circulação",
			value: copies === 0 ? "0%" : `${Math.round(out / copies * 100)}%`,
			detail: `${out} exemplares fora da estante`
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
				title: "Relatórios",
				lede: "Circulação do acervo entre liceus, institutos e universidades de Angola."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "grid gap-3 md:grid-cols-3",
				children: stats.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-panel border border-line bg-surface p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: stat.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-3xl font-semibold tracking-tight tabular-nums",
							children: stat.value
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: stat.detail
						})
					]
				}, stat.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportsCharts, {})
		]
	});
}
//#endregion
export { RelatoriosPage as component };
