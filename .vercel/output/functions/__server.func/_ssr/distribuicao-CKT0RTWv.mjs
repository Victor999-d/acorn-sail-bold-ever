import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as PageIntro, s as SearchNote } from "./ui-Bku45QrP.mjs";
import { n as LoansTable, t as LoanForm } from "./loans-DPTGqVQf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/distribuicao-CKT0RTWv.js
var import_jsx_runtime = require_jsx_runtime();
function DistribuicaoPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Distribuição",
			lede: "Registre retiradas e marque a devolução quando o exemplar voltar ao acervo."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchNote, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-start gap-5 xl:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-0 xl:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoansTable, {
					filterable: true,
					title: "Movimentação"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "xl:sticky xl:top-24 xl:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoanForm, {})
			})]
		})
	] });
}
//#endregion
export { DistribuicaoPage as component };
