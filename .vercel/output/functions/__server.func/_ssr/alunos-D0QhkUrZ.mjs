import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as PageIntro, s as SearchNote } from "./ui-Bku45QrP.mjs";
import { i as StudentTable, r as StudentForm } from "./people-CxSwZvPN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/alunos-D0QhkUrZ.js
var import_jsx_runtime = require_jsx_runtime();
function AlunosPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Alunos",
			lede: "Estudantes autorizados a retirar livros nas instituições da rede."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchNote, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-start gap-5 xl:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-0 xl:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentTable, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "xl:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentForm, {})
			})]
		})
	] });
}
//#endregion
export { AlunosPage as component };
