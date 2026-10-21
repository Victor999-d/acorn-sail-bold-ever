import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as cn, s as CATEGORIES } from "./router-DtOsU2dY.mjs";
import { r as PageIntro, s as SearchNote } from "./ui-Bku45QrP.mjs";
import { n as BookForm, r as useVisibleBooks, t as BookCatalog } from "./books-CF9WjxOZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/livros-DJjL0sCJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LivrosPage() {
	const books = useVisibleBooks();
	const [category, setCategory] = (0, import_react.useState)("Todas");
	const visible = category === "Todas" ? books : books.filter((book) => book.category === category);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Livros",
			lede: "Catálogo da rede, com exemplares disponíveis e entrada de títulos novos."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchNote, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-5 flex flex-wrap gap-2",
			role: "group",
			"aria-label": "Filtrar por categoria",
			children: ["Todas", ...CATEGORIES].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": category === item,
				onClick: () => setCategory(item),
				className: cn("h-11 rounded-full px-4 text-sm font-medium transition-colors duration-150", category === item ? "bg-primary text-on-primary" : "border border-line bg-surface text-muted hover:text-ink"),
				children: item
			}, item))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-start gap-5 xl:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-0 xl:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookCatalog, {
					books: visible,
					title: category === "Todas" ? "Todos os títulos" : category
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "xl:sticky xl:top-24 xl:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookForm, {})
			})]
		})
	] });
}
//#endregion
export { LivrosPage as component };
