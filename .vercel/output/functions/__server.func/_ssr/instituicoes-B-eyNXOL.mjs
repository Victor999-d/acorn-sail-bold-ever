import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as PageIntro, s as SearchNote } from "./ui-Bku45QrP.mjs";
import { n as InstitutionForm, t as InstitutionBoard } from "./people-CxSwZvPN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/instituicoes-B-eyNXOL.js
var import_jsx_runtime = require_jsx_runtime();
function InstituicoesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Instituições",
			lede: "Escolas e universidades que fazem parte da distribuição de livros."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchNote, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-start gap-5 xl:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-0 xl:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstitutionBoard, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "xl:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstitutionForm, {})
			})]
		})
	] });
}
//#endregion
export { InstituicoesPage as component };
