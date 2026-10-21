import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useToday, d as loanStatus, i as useLongDate, o as useEdu, r as useGreeting } from "./router-DtOsU2dY.mjs";
import { s as SearchNote } from "./ui-Bku45QrP.mjs";
import { n as LoansTable } from "./loans-DPTGqVQf.mjs";
import { n as BookForm, r as useVisibleBooks, t as BookCatalog } from "./books-CF9WjxOZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B5BPyOcy.js
var import_jsx_runtime = require_jsx_runtime();
function MetricCards() {
	const { books, students, institutions, loans } = useEdu();
	const today = useToday();
	const copies = books.reduce((sum, book) => sum + book.quantity, 0);
	const openLoans = loans.filter((loan) => !loan.returned);
	const overdue = openLoans.filter((loan) => loanStatus(loan, today) === "Atrasado").length;
	const schools = institutions.filter((item) => item.kind === "Escola").length;
	const universities = institutions.length - schools;
	const cards = [
		{
			to: "/livros",
			label: "Total de livros",
			value: copies.toLocaleString("pt-BR"),
			detail: `${books.length} títulos no catálogo`
		},
		{
			to: "/alunos",
			label: "Alunos cadastrados",
			value: students.length.toLocaleString("pt-BR"),
			detail: "Vinculados às instituições da rede"
		},
		{
			to: "/distribuicao",
			label: "Empréstimos ativos",
			value: openLoans.length.toLocaleString("pt-BR"),
			detail: overdue === 1 ? "1 devolução atrasada" : `${overdue} devoluções atrasadas`
		},
		{
			to: "/instituicoes",
			label: "Instituições",
			value: institutions.length.toLocaleString("pt-BR"),
			detail: `${schools} escolas · ${universities} universidades`
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4",
		children: cards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: card.to,
			className: "rounded-panel border border-line bg-surface p-4 shadow-card transition-colors duration-150 hover:border-primary/30 sm:p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: card.label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-3xl font-semibold tracking-tight tabular-nums text-ink",
					children: card.value
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: card.detail
				})
			]
		}, card.label))
	});
}
function DashboardPage() {
	const { settings } = useEdu();
	const greeting = useGreeting();
	const dateLabel = useLongDate();
	const books = useVisibleBooks();
	const first = settings.owner.split(" ")[0] || settings.owner;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: dateLabel
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-1 text-2xl font-semibold tracking-tight text-ink",
					children: [
						greeting,
						", ",
						first
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 max-w-2xl text-sm text-muted",
					children: [
						"Acompanhe o acervo, os alunos e as distribuições de ",
						settings.orgName,
						"."
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchNote, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCards, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-5 xl:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 xl:col-span-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoansTable, {
						limit: 5,
						dense: true,
						title: "Distribuições recentes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/distribuicao",
							className: "text-sm font-medium text-primary",
							children: "Ver todas as distribuições"
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "xl:sticky xl:top-24 xl:col-span-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookForm, {})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookCatalog, {
				books,
				title: "Catálogo",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/livros",
					className: "text-sm font-medium text-primary",
					children: "Abrir catálogo"
				})
			})
		]
	});
}
//#endregion
export { DashboardPage as component };
