import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as availableCopies, f as matchesQuery, o as useEdu, p as monogram, s as CATEGORIES, u as formatIsbn } from "./router-DtOsU2dY.mjs";
import { a as PrimaryButton, c as SectionTitle, d as StockBadge, f as TextInput, i as Panel, l as SelectInput, n as Field, t as EmptyState } from "./ui-Bku45QrP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/books-CF9WjxOZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Motif({ tone }) {
	if (tone === "azure") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "cover-motif",
		viewBox: "0 0 80 120",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "66",
			cy: "24",
			r: "20",
			fill: "currentColor",
			opacity: "0.16"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "16",
			cy: "100",
			r: "26",
			fill: "currentColor",
			opacity: "0.12"
		})]
	});
	if (tone === "navy") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: "cover-motif",
		viewBox: "0 0 80 120",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M-4 96 84 18",
			stroke: "currentColor",
			strokeWidth: "10",
			opacity: "0.16"
		})
	});
	if (tone === "mist") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: "cover-motif",
		viewBox: "0 0 80 120",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M8 36h64M8 48h48M8 60h56",
			stroke: "currentColor",
			strokeWidth: "2",
			opacity: "0.28"
		})
	});
	if (tone === "sea") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: "cover-motif",
		viewBox: "0 0 80 120",
		"aria-hidden": "true",
		children: Array.from({ length: 5 }).map((_, row) => Array.from({ length: 3 }).map((__, col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: 18 + col * 22,
			cy: 28 + row * 18,
			r: "2.2",
			fill: "currentColor",
			opacity: "0.35"
		}, `${row}-${col}`)))
	});
	if (tone === "ink") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: "cover-motif",
		viewBox: "0 0 80 120",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M8 86c18-28 46-28 64 0",
			stroke: "currentColor",
			strokeWidth: "8",
			fill: "none",
			opacity: "0.2"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: "cover-motif",
		viewBox: "0 0 80 120",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M20 8v104M40 8v104M60 8v104M0 30h80M0 60h80M0 90h80",
			stroke: "currentColor",
			strokeWidth: "1",
			opacity: "0.28"
		})
	});
}
function BookCover({ book }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "cover",
		"data-tone": book.tone,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Motif, { tone: book.tone }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "cover-mono",
				children: monogram(book.title)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "cover-imprint",
				children: "EDU"
			})
		]
	});
}
var EMPTY = {
	title: "",
	author: "",
	isbn: "",
	publisher: "",
	quantity: "",
	category: ""
};
function BookForm() {
	const { addBook } = useEdu();
	const [values, setValues] = (0, import_react.useState)(EMPTY);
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
		const result = addBook(values);
		if (!result.ok) {
			setErrors(result.errors);
			setMessage("");
			return;
		}
		setErrors({});
		setValues(EMPTY);
		setMessage("Livro cadastrado no acervo.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg font-semibold tracking-tight",
			children: "Cadastrar livro"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: "Inclua um título novo no catálogo da rede."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-5 flex flex-col gap-4",
			onSubmit,
			noValidate: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Título",
					error: errors.title,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: values.title,
						onChange: (event) => set("title", event.target.value),
						placeholder: "Nome do livro",
						autoComplete: "off"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Autor",
					error: errors.author,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: values.author,
						onChange: (event) => set("author", event.target.value),
						placeholder: "Nome do autor",
						autoComplete: "off"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "ISBN",
					error: errors.isbn,
					hint: "10 ou 13 dígitos",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: values.isbn,
						onChange: (event) => set("isbn", event.target.value),
						placeholder: "978...",
						inputMode: "numeric",
						autoComplete: "off"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Editora",
					error: errors.publisher,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: values.publisher,
						onChange: (event) => set("publisher", event.target.value),
						placeholder: "Nome da editora",
						autoComplete: "off"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Quantidade",
						error: errors.quantity,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: values.quantity,
							onChange: (event) => set("quantity", event.target.value),
							placeholder: "0",
							inputMode: "numeric"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Categoria",
						error: errors.category,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
							value: values.category,
							onChange: (event) => set("category", event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Selecione"
							}), CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: category,
								children: category
							}, category))]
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
					className: "w-full",
					children: "Cadastrar livro"
				})
			]
		})
	] });
}
function BookCatalog({ books, title = "Catálogo", action }) {
	const { loans } = useEdu();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
		title,
		action
	}), books.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "Nenhum livro por aqui",
		detail: "Ajuste a busca ou cadastre um título novo."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3",
		children: books.map((book) => {
			const available = availableCopies(book, loans);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "flex h-full gap-4 rounded-panel border border-line bg-surface p-4 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-20 shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookCover, { book })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-start justify-between gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "line-clamp-2 font-medium tracking-tight text-ink",
								children: book.title
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 truncate text-sm text-muted",
							children: book.author
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm text-faint",
							children: book.publisher
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-mono text-xs tracking-wide text-faint",
							children: formatIsbn(book.isbn)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm tabular-nums text-ink",
									children: [
										available,
										" de ",
										book.quantity
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-muted",
									children: book.category
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StockBadge, { available })
							]
						})
					]
				})]
			}) }, book.id);
		})
	})] });
}
function useVisibleBooks() {
	const { books, query } = useEdu();
	return books.filter((book) => matchesQuery(`${book.title} ${book.author} ${book.publisher} ${book.isbn} ${book.category}`, query));
}
//#endregion
export { BookForm as n, useVisibleBooks as r, BookCatalog as t };
