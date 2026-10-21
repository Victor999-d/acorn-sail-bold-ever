import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useToday, c as availableCopies, d as loanStatus, f as matchesQuery, l as formatDate, o as useEdu } from "./router-DtOsU2dY.mjs";
import { a as PrimaryButton, c as SectionTitle, f as TextInput, i as Panel, l as SelectInput, n as Field, t as EmptyState, u as StatusBadge } from "./ui-Bku45QrP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/loans-DPTGqVQf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILTERS = [
	"Todos",
	"Em aberto",
	"Atrasados",
	"Devolvidos"
];
function LoansTable({ limit, filterable = false, dense = false, title = "Distribuições recentes" }) {
	const { loans, books, students, institutions, query, returnLoan } = useEdu();
	const today = useToday();
	const [filter, setFilter] = (0, import_react.useState)("Todos");
	const rows = loans.map((loan) => {
		const book = books.find((item) => item.id === loan.bookId);
		const student = students.find((item) => item.id === loan.studentId);
		return {
			loan,
			book,
			student,
			institution: institutions.find((item) => item.id === student?.institutionId),
			status: loanStatus(loan, today)
		};
	}).filter((row) => row.book && row.student).filter((row) => {
		const blob = `${row.book?.title} ${row.student?.name} ${row.institution?.name}`;
		return matchesQuery(blob, query);
	}).filter((row) => {
		if (!filterable || filter === "Todos") return true;
		if (filter === "Devolvidos") return row.status === "Devolvido";
		if (filter === "Atrasados") return row.status === "Atrasado";
		return row.status !== "Devolvido";
	}).sort((a, b) => a.loan.date < b.loan.date ? 1 : a.loan.date > b.loan.date ? -1 : 0);
	const visible = typeof limit === "number" ? rows.slice(0, limit) : rows;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
			title,
			action: filterable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				role: "group",
				"aria-label": "Filtrar distribuições",
				children: FILTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": filter === item,
					onClick: () => setFilter(item),
					className: filter === item ? "h-11 rounded-full bg-primary-soft px-3 text-sm font-medium text-primary-ink" : "h-11 rounded-full px-3 text-sm font-medium text-muted hover:bg-paper",
					children: item
				}, item))
			}) : null
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-hidden rounded-panel border border-line bg-surface shadow-card",
			children: visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "Nenhuma distribuição",
					detail: "Os empréstimos da rede aparecem nesta lista."
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full border-collapse text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
							className: "sr-only",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-line text-left text-xs font-medium text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-medium",
									children: "Livro"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-medium",
									children: "Aluno"
								}),
								dense ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-medium",
									children: "Instituição"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-medium",
									children: "Retirada"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-medium",
									children: "Devolução"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-medium",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-medium",
									"aria-label": "Ação"
								})
							]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: visible.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-line last:border-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "max-w-xs px-4 py-3 font-medium text-ink",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "line-clamp-2",
										children: row.book?.title
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 whitespace-nowrap",
									children: row.student?.name
								}),
								dense ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 whitespace-nowrap text-muted",
									children: row.institution?.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 whitespace-nowrap tabular-nums text-muted",
									children: formatDate(row.loan.date)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 whitespace-nowrap tabular-nums text-muted",
									children: formatDate(row.loan.due)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 whitespace-nowrap",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: row.status })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-right",
									children: row.loan.returned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-faint",
										children: "Concluído"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "h-11 text-sm font-medium text-primary",
										onClick: () => returnLoan(row.loan.id),
										children: "Devolver"
									})
								})
							]
						}, row.loan.id)) })
					]
				})
			})
		})]
	});
}
function LoanForm() {
	const edu = useEdu();
	const today = useToday();
	const [values, setValues] = (0, import_react.useState)({
		bookId: "",
		studentId: "",
		due: ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const [message, setMessage] = (0, import_react.useState)("");
	function set(key, value) {
		setValues((current) => ({
			...current,
			[key]: value
		}));
		setMessage("");
	}
	function onSubmit(event) {
		event.preventDefault();
		const result = edu.addLoan(values, today);
		if (!result.ok) {
			setErrors(result.errors);
			setMessage("");
			return;
		}
		setErrors({});
		setValues({
			bookId: "",
			studentId: "",
			due: ""
		});
		setMessage("Empréstimo registrado.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg font-semibold tracking-tight",
			children: "Novo empréstimo"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: "Entregue um exemplar a um aluno da rede."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-5 flex flex-col gap-4",
			onSubmit,
			noValidate: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Livro",
					error: errors.bookId,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
						value: values.bookId,
						onChange: (event) => set("bookId", event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Selecione"
						}), edu.books.map((book) => {
							const available = availableCopies(book, edu.loans);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: book.id,
								disabled: available < 1,
								children: [
									book.title,
									" · ",
									available,
									" disponíveis"
								]
							}, book.id);
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Aluno",
					error: errors.studentId,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
						value: values.studentId,
						onChange: (event) => set("studentId", event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Selecione"
						}), edu.students.map((student) => {
							const school = edu.institutions.find((item) => item.id === student.institutionId);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: student.id,
								children: [
									student.name,
									" · ",
									school?.name ?? "Sem instituição"
								]
							}, student.id);
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Devolução prevista",
					error: errors.due,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: values.due,
						onChange: (event) => set("due", event.target.value)
					})
				}),
				message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "text-sm text-ok",
					children: message
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
					type: "submit",
					children: "Registrar distribuição"
				})
			]
		})
	] });
}
//#endregion
export { LoansTable as n, LoanForm as t };
