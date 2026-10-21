import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useToday, d as loanStatus, f as matchesQuery, o as useEdu } from "./router-DtOsU2dY.mjs";
import { a as PrimaryButton, f as TextInput, i as Panel, l as SelectInput, n as Field, t as EmptyState } from "./ui-Bku45QrP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/people-CxSwZvPN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function InstitutionBoard() {
	const { institutions, students, loans, query } = useEdu();
	const today = useToday();
	const visible = institutions.filter((item) => matchesQuery(`${item.name} ${item.city} ${item.kind}`, query));
	if (visible.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "Nenhuma instituição",
		detail: "Cadastre uma escola ou universidade da rede."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "grid grid-cols-1 gap-3 md:grid-cols-2",
		children: visible.map((item) => {
			const people = students.filter((student) => student.institutionId === item.id);
			const open = loans.filter((loan) => {
				if (loan.returned) return false;
				return people.some((student) => student.id === loan.studentId);
			}).length;
			const overdue = loans.filter((loan) => {
				if (loanStatus(loan, today) !== "Atrasado") return false;
				return people.some((student) => student.id === loan.studentId);
			}).length;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "h-full rounded-panel border border-line bg-surface p-5 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-semibold tracking-tight",
							children: item.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-ink",
							children: item.kind
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							item.city,
							", ",
							item.state
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted",
								children: "Alunos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-lg font-semibold tabular-nums",
								children: people.length
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted",
								children: "Em aberto"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-lg font-semibold tabular-nums",
								children: open
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted",
								children: "Atrasos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-lg font-semibold tabular-nums",
								children: overdue
							})] })
						]
					})
				]
			}) }, item.id);
		})
	});
}
function InstitutionForm() {
	const { addInstitution } = useEdu();
	const [values, setValues] = (0, import_react.useState)({
		name: "",
		kind: "Escola",
		city: "",
		state: ""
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
		const result = addInstitution(values);
		if (!result.ok) {
			setErrors(result.errors);
			return;
		}
		setErrors({});
		setValues({
			name: "",
			kind: "Escola",
			city: "",
			state: ""
		});
		setMessage("Instituição adicionada.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg font-semibold tracking-tight",
			children: "Nova instituição"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: "Escolas e universidades que recebem o acervo."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-5 flex flex-col gap-4",
			onSubmit,
			noValidate: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Nome",
					error: errors.name,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: values.name,
						onChange: (event) => set("name", event.target.value),
						autoComplete: "off"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tipo",
					error: errors.kind,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
						value: values.kind,
						onChange: (event) => set("kind", event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "Escola",
							children: "Escola"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "Universidade",
							children: "Universidade"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Cidade",
						error: errors.city,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: values.city,
							onChange: (event) => set("city", event.target.value),
							autoComplete: "off"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Província",
						error: errors.state,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: values.state,
							onChange: (event) => set("state", event.target.value),
							placeholder: "Luanda",
							autoComplete: "off"
						})
					})]
				}),
				message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "text-sm text-ok",
					children: message
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
					type: "submit",
					children: "Salvar instituição"
				})
			]
		})
	] });
}
function StudentTable() {
	const { students, institutions, loans, query } = useEdu();
	const today = useToday();
	const visible = students.filter((student) => {
		const school = institutions.find((item) => item.id === student.institutionId);
		return matchesQuery(`${student.name} ${student.level} ${school?.name ?? ""}`, query);
	});
	if (visible.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "Nenhum aluno",
		detail: "Cadastre estudantes para liberar empréstimos."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-hidden rounded-panel border border-line bg-surface shadow-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full border-collapse text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
						className: "sr-only",
						children: "Alunos cadastrados"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-line text-left text-xs font-medium text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-medium",
								children: "Aluno"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-medium",
								children: "Instituição"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-medium",
								children: "Classe"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-medium",
								children: "Em aberto"
							})
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: visible.map((student) => {
						const school = institutions.find((item) => item.id === student.institutionId);
						const open = loans.filter((loan) => loan.studentId === student.id && loanStatus(loan, today) !== "Devolvido").length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-line last:border-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 font-medium whitespace-nowrap",
									children: student.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 whitespace-nowrap text-muted",
									children: school?.name ?? "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 whitespace-nowrap",
									children: student.level
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 tabular-nums",
									children: open
								})
							]
						}, student.id);
					}) })
				]
			})
		})
	});
}
function StudentForm() {
	const { addStudent, institutions } = useEdu();
	const [values, setValues] = (0, import_react.useState)({
		name: "",
		institutionId: institutions[0]?.id ?? "",
		level: ""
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
		const result = addStudent(values);
		if (!result.ok) {
			setErrors(result.errors);
			return;
		}
		setErrors({});
		setValues({
			name: "",
			institutionId: values.institutionId,
			level: ""
		});
		setMessage("Aluno cadastrado.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg font-semibold tracking-tight",
			children: "Novo aluno"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: "O aluno precisa estar ligado a uma instituição."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-5 flex flex-col gap-4",
			onSubmit,
			noValidate: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Nome",
					error: errors.name,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: values.name,
						onChange: (event) => set("name", event.target.value),
						autoComplete: "off"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Instituição",
					error: errors.institutionId,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
						value: values.institutionId,
						onChange: (event) => set("institutionId", event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Selecione"
						}), institutions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item.id,
							children: item.name
						}, item.id))]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Classe ou curso",
					error: errors.level,
					hint: "Ex.: 11.ª classe, Licenciatura",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: values.level,
						onChange: (event) => set("level", event.target.value),
						autoComplete: "off"
					})
				}),
				message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "text-sm text-ok",
					children: message
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
					type: "submit",
					children: "Cadastrar aluno"
				})
			]
		})
	] });
}
//#endregion
export { StudentTable as i, InstitutionForm as n, StudentForm as r, InstitutionBoard as t };
