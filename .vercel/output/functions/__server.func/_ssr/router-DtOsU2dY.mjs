import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useRouter, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Settings, c as Menu, d as ChartColumn, f as Building2, h as ArrowRightLeft, i as Sun, l as Library, m as Bell, n as Users, o as Search, p as BookOpen, r as TriangleAlert, s as Moon, t as X, u as LayoutDashboard } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DtOsU2dY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var CATEGORIES = [
	"Exatas",
	"Humanas",
	"Ciências",
	"Literatura",
	"Tecnologia",
	"Didático"
];
var TONES = [
	"azure",
	"navy",
	"mist",
	"sea",
	"ink",
	"slate"
];
var SEED = {
	settings: {
		orgName: "Rede EduLivros",
		owner: "Nádia Manuel",
		email: "coordenacao@edulivros.co.ao",
		notifyOverdue: true,
		notifyStock: true,
		theme: "light"
	},
	institutions: [
		{
			id: "i1",
			name: "Liceu da Mutamba",
			kind: "Escola",
			city: "Luanda",
			state: "Luanda"
		},
		{
			id: "i2",
			name: "Universidade do Planalto",
			kind: "Universidade",
			city: "Huambo",
			state: "Huambo"
		},
		{
			id: "i3",
			name: "Instituto Médio de Benguela",
			kind: "Escola",
			city: "Benguela",
			state: "Benguela"
		},
		{
			id: "i4",
			name: "Instituto Superior de Lubango",
			kind: "Universidade",
			city: "Lubango",
			state: "Huíla"
		}
	],
	students: [
		{
			id: "s1",
			name: "Helena Domingos",
			institutionId: "i1",
			level: "11.ª classe"
		},
		{
			id: "s2",
			name: "Pedro Kapingana",
			institutionId: "i1",
			level: "12.ª classe"
		},
		{
			id: "s3",
			name: "Ana Luísa Costa",
			institutionId: "i2",
			level: "Licenciatura"
		},
		{
			id: "s4",
			name: "João Sebastião",
			institutionId: "i2",
			level: "Licenciatura"
		},
		{
			id: "s5",
			name: "Beatriz Nogueira",
			institutionId: "i3",
			level: "10.ª classe"
		},
		{
			id: "s6",
			name: "Lucas Muongo",
			institutionId: "i3",
			level: "9.ª classe"
		},
		{
			id: "s7",
			name: "Camila Faria",
			institutionId: "i4",
			level: "Licenciatura"
		},
		{
			id: "s8",
			name: "Rafael Kiala",
			institutionId: "i4",
			level: "Licenciatura"
		},
		{
			id: "s9",
			name: "Marina Teixeira",
			institutionId: "i1",
			level: "10.ª classe"
		},
		{
			id: "s10",
			name: "Dário Sassoma",
			institutionId: "i2",
			level: "Mestrado"
		}
	],
	books: [
		{
			id: "b1",
			title: "Fundamentos de Álgebra",
			author: "Maria Alves",
			isbn: "9788535261234",
			publisher: "Plural Editores",
			quantity: 24,
			category: "Exatas",
			tone: "azure"
		},
		{
			id: "b2",
			title: "História de Angola",
			author: "João Silveira",
			isbn: "9788500123487",
			publisher: "Mayamba",
			quantity: 18,
			category: "Humanas",
			tone: "navy"
		},
		{
			id: "b3",
			title: "Biologia Celular",
			author: "Ana Costa",
			isbn: "9788522129081",
			publisher: "Texto Editores",
			quantity: 30,
			category: "Ciências",
			tone: "sea"
		},
		{
			id: "b4",
			title: "Introdução à Programação",
			author: "Paula Ribeiro",
			isbn: "9788575224560",
			publisher: "Plural Editores",
			quantity: 6,
			category: "Tecnologia",
			tone: "ink"
		},
		{
			id: "b5",
			title: "Literatura Angolana",
			author: "Beatriz Nunes",
			isbn: "9788535912348",
			publisher: "Chá de Caxinde",
			quantity: 15,
			category: "Literatura",
			tone: "mist"
		},
		{
			id: "b6",
			title: "Geografia de Angola",
			author: "Carlos Mendes",
			isbn: "9788547221096",
			publisher: "Texto Editores",
			quantity: 20,
			category: "Humanas",
			tone: "slate"
		},
		{
			id: "b7",
			title: "Química Orgânica",
			author: "Helena Duarte",
			isbn: "9788521612340",
			publisher: "Plural Editores",
			quantity: 4,
			category: "Ciências",
			tone: "azure"
		},
		{
			id: "b8",
			title: "Produção de Texto",
			author: "Rafael Moura",
			isbn: "9788532309871",
			publisher: "Mayamba",
			quantity: 16,
			category: "Didático",
			tone: "navy"
		}
	],
	loans: [
		{
			id: "l1",
			bookId: "b1",
			studentId: "s1",
			date: "2026-09-02",
			due: "2026-10-02",
			returned: false
		},
		{
			id: "l2",
			bookId: "b2",
			studentId: "s3",
			date: "2026-09-18",
			due: "2026-11-18",
			returned: false
		},
		{
			id: "l3",
			bookId: "b3",
			studentId: "s5",
			date: "2026-08-20",
			due: "2026-09-20",
			returned: true
		},
		{
			id: "l4",
			bookId: "b4",
			studentId: "s6",
			date: "2026-10-01",
			due: "2026-10-10",
			returned: false
		},
		{
			id: "l5",
			bookId: "b7",
			studentId: "s7",
			date: "2026-10-05",
			due: "2026-11-05",
			returned: false
		},
		{
			id: "l6",
			bookId: "b7",
			studentId: "s4",
			date: "2026-10-06",
			due: "2026-11-06",
			returned: false
		},
		{
			id: "l7",
			bookId: "b6",
			studentId: "s2",
			date: "2026-09-28",
			due: "2026-10-28",
			returned: false
		},
		{
			id: "l8",
			bookId: "b5",
			studentId: "s9",
			date: "2026-07-12",
			due: "2026-08-12",
			returned: true
		},
		{
			id: "l9",
			bookId: "b8",
			studentId: "s10",
			date: "2026-10-08",
			due: "2026-12-08",
			returned: false
		},
		{
			id: "l10",
			bookId: "b4",
			studentId: "s8",
			date: "2026-09-01",
			due: "2026-09-30",
			returned: false
		},
		{
			id: "l11",
			bookId: "b3",
			studentId: "s2",
			date: "2026-10-12",
			due: "2026-11-30",
			returned: false
		},
		{
			id: "l12",
			bookId: "b1",
			studentId: "s9",
			date: "2026-10-14",
			due: "2026-11-14",
			returned: false
		}
	]
};
function seedState() {
	return structuredClone(SEED);
}
function isbnKey(value) {
	return value.replace(/[^0-9Xx]/g, "").toUpperCase();
}
function formatIsbn(isbn) {
	const digits = isbnKey(isbn);
	if (digits.length !== 13) return isbn;
	return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5, 9)}-${digits.slice(9, 12)}-${digits.slice(12)}`;
}
function formatDate(iso) {
	const [year, month, day] = iso.split("-");
	if (!year || !month || !day) return iso;
	return `${day}/${month}/${year}`;
}
function availableCopies(book, loans) {
	const out = loans.filter((loan) => loan.bookId === book.id && !loan.returned).length;
	return Math.max(0, book.quantity - out);
}
function loanStatus(loan, today) {
	if (loan.returned) return "Devolvido";
	if (loan.due < today) return "Atrasado";
	return "Ativo";
}
function matchesQuery(value, query) {
	const needle = query.trim().toLocaleLowerCase("pt-BR");
	if (!needle) return true;
	return value.toLocaleLowerCase("pt-BR").includes(needle);
}
function monogram(title) {
	const skip = /* @__PURE__ */ new Set([
		"de",
		"da",
		"do",
		"das",
		"dos",
		"e",
		"a",
		"o",
		"à",
		"em"
	]);
	const parts = title.split(/\s+/).map((part) => part.trim()).filter((part) => part && !skip.has(part.toLocaleLowerCase("pt-BR")));
	return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toLocaleUpperCase("pt-BR") || "ED";
}
function initials(name) {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "EL";
	const last = parts.length > 1 ? parts[parts.length - 1] : "";
	return `${parts[0]?.[0] ?? ""}${last?.[0] ?? ""}`.toLocaleUpperCase("pt-BR");
}
function validateBook(input, books, ignoreId) {
	const errors = {};
	if (input.title.trim().length < 2) errors.title = "Informe o título.";
	else if (input.title.trim().length > 140) errors.title = "Título longo demais.";
	if (input.author.trim().length < 2) errors.author = "Informe o autor.";
	else if (input.author.trim().length > 80) errors.author = "Nome longo demais.";
	const key = isbnKey(input.isbn);
	if (key.length !== 10 && key.length !== 13) errors.isbn = "Use um ISBN com 10 ou 13 dígitos.";
	else if (books.some((book) => book.id !== ignoreId && isbnKey(book.isbn) === key)) errors.isbn = "Este ISBN já está no acervo.";
	if (input.publisher.trim().length < 2) errors.publisher = "Informe a editora.";
	else if (input.publisher.trim().length > 80) errors.publisher = "Nome longo demais.";
	if (!/^\d+$/.test(input.quantity.trim())) errors.quantity = "Informe um número inteiro.";
	else {
		const quantity = Number(input.quantity);
		if (quantity < 1 || quantity > 9999) errors.quantity = "Use uma quantidade entre 1 e 9999.";
	}
	if (!CATEGORIES.includes(input.category)) errors.category = "Escolha uma categoria.";
	return errors;
}
function validateStudent(input, institutions) {
	const errors = {};
	if (input.name.trim().length < 3) errors.name = "Informe o nome do aluno.";
	else if (input.name.trim().length > 80) errors.name = "Nome longo demais.";
	if (!institutions.some((item) => item.id === input.institutionId)) errors.institutionId = "Escolha a instituição.";
	if (input.level.trim().length < 2) errors.level = "Informe a classe ou o curso.";
	else if (input.level.trim().length > 40) errors.level = "Texto longo demais.";
	return errors;
}
function validateInstitution(input) {
	const errors = {};
	if (input.name.trim().length < 3) errors.name = "Informe o nome da instituição.";
	else if (input.name.trim().length > 80) errors.name = "Nome longo demais.";
	if (input.kind !== "Escola" && input.kind !== "Universidade") errors.kind = "Escolha o tipo.";
	if (input.city.trim().length < 2) errors.city = "Informe a cidade.";
	else if (input.city.trim().length > 60) errors.city = "Cidade longa demais.";
	if (!/^[\p{L}\s.'-]{2,40}$/u.test(input.state.trim())) errors.state = "Informe a província.";
	return errors;
}
function validateLoan(input, state, today) {
	const errors = {};
	const book = state.books.find((item) => item.id === input.bookId);
	const student = state.students.find((item) => item.id === input.studentId);
	if (!book) errors.bookId = "Escolha um livro.";
	else if (availableCopies(book, state.loans) < 1) errors.bookId = "Não há exemplares disponíveis.";
	if (!student) errors.studentId = "Escolha um aluno.";
	if (!/^\d{4}-\d{2}-\d{2}$/.test(input.due)) errors.due = "Informe a data de devolução.";
	else if (input.due < today) errors.due = "A devolução não pode ser anterior a hoje.";
	if (book && student) {
		if (state.loans.some((loan) => loan.bookId === book.id && loan.studentId === student.id && !loan.returned)) errors.studentId = "Este aluno já está com um exemplar deste título.";
	}
	return errors;
}
function isAppState(value) {
	if (!value || typeof value !== "object") return false;
	const data = value;
	if (!(Array.isArray(data.books) && Array.isArray(data.students) && Array.isArray(data.institutions) && Array.isArray(data.loans) && !!data.settings && typeof data.settings.orgName === "string" && typeof data.settings.owner === "string")) return false;
	if (data.settings.theme !== "light" && data.settings.theme !== "dark") data.settings.theme = "light";
	return true;
}
function uid(prefix) {
	return `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-3)}`;
}
var STORAGE_KEY = "edulivros.v2";
var EduContext = (0, import_react.createContext)(null);
function readSaved() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		return isAppState(parsed) ? parsed : null;
	} catch {
		return null;
	}
}
function EduProvider({ children }) {
	const [state, setState] = (0, import_react.useState)(seedState);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const saved = readSaved();
		if (saved) setState(saved);
		setHydrated(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
	}, [state, hydrated]);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		const dark = state.settings.theme === "dark";
		document.documentElement.classList.toggle("dark", dark);
		const meta = document.querySelector("meta[name=\"theme-color\"]");
		if (meta) meta.setAttribute("content", dark ? "#0e141d" : "#f4f7fb");
	}, [state.settings.theme, hydrated]);
	const value = {
		...state,
		query,
		setQuery,
		addBook(input) {
			const errors = validateBook(input, state.books);
			if (Object.keys(errors).length > 0) return {
				ok: false,
				errors
			};
			const book = {
				id: uid("b"),
				title: input.title.trim(),
				author: input.author.trim(),
				isbn: input.isbn.replace(/[^0-9Xx]/g, "").toUpperCase(),
				publisher: input.publisher.trim(),
				quantity: Number(input.quantity),
				category: input.category,
				tone: TONES[state.books.length % TONES.length] ?? "azure"
			};
			setState((current) => ({
				...current,
				books: [book, ...current.books]
			}));
			return { ok: true };
		},
		addStudent(input) {
			const errors = validateStudent(input, state.institutions);
			if (Object.keys(errors).length > 0) return {
				ok: false,
				errors
			};
			const student = {
				id: uid("s"),
				name: input.name.trim(),
				institutionId: input.institutionId,
				level: input.level.trim()
			};
			setState((current) => ({
				...current,
				students: [student, ...current.students]
			}));
			return { ok: true };
		},
		addInstitution(input) {
			const errors = validateInstitution(input);
			if (Object.keys(errors).length > 0) return {
				ok: false,
				errors
			};
			const institution = {
				id: uid("i"),
				name: input.name.trim(),
				kind: input.kind,
				city: input.city.trim(),
				state: input.state.trim()
			};
			setState((current) => ({
				...current,
				institutions: [...current.institutions, institution]
			}));
			return { ok: true };
		},
		addLoan(input, today) {
			const errors = validateLoan(input, state, today);
			if (Object.keys(errors).length > 0) return {
				ok: false,
				errors
			};
			const loan = {
				id: uid("l"),
				bookId: input.bookId,
				studentId: input.studentId,
				date: today,
				due: input.due,
				returned: false
			};
			setState((current) => ({
				...current,
				loans: [loan, ...current.loans]
			}));
			return { ok: true };
		},
		returnLoan(id) {
			setState((current) => ({
				...current,
				loans: current.loans.map((loan) => loan.id === id ? {
					...loan,
					returned: true
				} : loan)
			}));
		},
		updateSettings(patch) {
			setState((current) => ({
				...current,
				settings: {
					...current.settings,
					...patch
				}
			}));
		},
		reset() {
			setState(seedState());
			setQuery("");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EduContext.Provider, {
		value,
		children
	});
}
function useEdu() {
	const context = (0, import_react.useContext)(EduContext);
	if (!context) throw new Error("EduLivros não está disponível nesta tela.");
	return context;
}
var DEMO_TODAY = "2026-10-17";
function useToday() {
	const [today, setToday] = (0, import_react.useState)(DEMO_TODAY);
	(0, import_react.useEffect)(() => {
		const now = /* @__PURE__ */ new Date();
		const local = /* @__PURE__ */ new Date(now.getTime() - now.getTimezoneOffset() * 6e4);
		setToday(local.toISOString().slice(0, 10));
	}, []);
	return today;
}
function useGreeting() {
	const [greeting, setGreeting] = (0, import_react.useState)("Olá");
	(0, import_react.useEffect)(() => {
		const hour = (/* @__PURE__ */ new Date()).getHours();
		if (hour < 12) setGreeting("Bom dia");
		else if (hour < 18) setGreeting("Boa tarde");
		else setGreeting("Boa noite");
	}, []);
	return greeting;
}
function useLongDate() {
	const [label, setLabel] = (0, import_react.useState)("17 de outubro de 2026");
	(0, import_react.useEffect)(() => {
		setLabel((/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR", {
			day: "numeric",
			month: "long",
			year: "numeric"
		}));
	}, []);
	return label;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var NAV = [
	{
		to: "/",
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/instituicoes",
		label: "Instituições",
		icon: Building2
	},
	{
		to: "/livros",
		label: "Livros",
		icon: Library
	},
	{
		to: "/alunos",
		label: "Alunos",
		icon: Users
	},
	{
		to: "/distribuicao",
		label: "Distribuição",
		icon: ArrowRightLeft
	},
	{
		to: "/relatorios",
		label: "Relatórios",
		icon: ChartColumn
	}
];
function NavLinks({ onNavigate }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const settingsActive = pathname === "/configuracoes";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "flex flex-1 flex-col gap-1 px-3 pb-4",
		"aria-label": "Principal",
		children: [NAV.map((item) => {
			const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
			const Icon = item.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: item.to,
				"aria-current": active ? "page" : void 0,
				onClick: onNavigate,
				className: cn("flex h-11 items-center gap-3 rounded-control px-3 text-sm font-medium transition-colors duration-150", active ? "bg-primary-soft text-primary-ink" : "text-muted hover:bg-paper hover:text-ink"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "size-4 shrink-0",
					strokeWidth: 1.75,
					"aria-hidden": "true"
				}), item.label]
			}, item.to);
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/configuracoes",
			"aria-current": settingsActive ? "page" : void 0,
			onClick: onNavigate,
			className: cn("mt-auto flex h-11 items-center gap-3 rounded-control px-3 text-sm font-medium transition-colors duration-150", settingsActive ? "bg-primary-soft text-primary-ink" : "text-muted hover:bg-paper hover:text-ink"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {
				className: "size-4 shrink-0",
				strokeWidth: 1.75,
				"aria-hidden": "true"
			}), "Configurações"]
		})]
	});
}
function Brand({ orgName }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3 px-5 py-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-10 shrink-0 place-items-center rounded-control bg-primary text-on-primary",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
				className: "size-5",
				strokeWidth: 1.75,
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-base font-semibold tracking-tight text-ink",
				children: "EduLivros"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block truncate text-xs text-muted",
				children: orgName
			})]
		})]
	});
}
function Shell({ children }) {
	const edu = useEdu();
	const today = useToday();
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [notesOpen, setNotesOpen] = (0, import_react.useState)(false);
	const [profileOpen, setProfileOpen] = (0, import_react.useState)(false);
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const searchRef = (0, import_react.useRef)(null);
	const notesRef = (0, import_react.useRef)(null);
	const profileRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setMenu(false);
		setNotesOpen(false);
		setProfileOpen(false);
		setSearchOpen(false);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		function onKey(event) {
			if (event.key === "Escape") {
				setMenu(false);
				setNotesOpen(false);
				setProfileOpen(false);
				setSearchOpen(false);
			}
		}
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, []);
	const notes = (0, import_react.useMemo)(() => {
		const items = [];
		if (edu.settings.notifyOverdue) for (const loan of edu.loans) {
			if (loanStatus(loan, today) !== "Atrasado") continue;
			const book = edu.books.find((item) => item.id === loan.bookId);
			const student = edu.students.find((item) => item.id === loan.studentId);
			if (!book || !student) continue;
			items.push({
				id: loan.id,
				title: "Devolução atrasada",
				detail: `${student.name} · ${book.title}`,
				to: "/distribuicao"
			});
		}
		if (edu.settings.notifyStock) for (const book of edu.books) {
			const available = availableCopies(book, edu.loans);
			if (available > 2) continue;
			items.push({
				id: `stock-${book.id}`,
				title: available === 0 ? "Título esgotado" : "Estoque baixo",
				detail: `${book.title} · ${available} disponível${available === 1 ? "" : "is"}`,
				to: "/livros"
			});
		}
		return items;
	}, [
		edu.books,
		edu.loans,
		edu.settings.notifyOverdue,
		edu.settings.notifyStock,
		edu.students,
		today
	]);
	const results = (0, import_react.useMemo)(() => {
		const q = edu.query.trim();
		if (q.length < 1) return {
			books: [],
			students: [],
			institutions: []
		};
		return {
			books: edu.books.filter((book) => matchesQuery(`${book.title} ${book.author} ${book.isbn}`, q)).slice(0, 4),
			students: edu.students.filter((student) => matchesQuery(student.name, q)).slice(0, 4),
			institutions: edu.institutions.filter((item) => matchesQuery(`${item.name} ${item.city}`, q)).slice(0, 3)
		};
	}, [
		edu.books,
		edu.institutions,
		edu.query,
		edu.students
	]);
	const hasResults = results.books.length + results.students.length + results.institutions.length > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink lg:flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-surface lg:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, { orgName: edu.settings.orgName }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLinks, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-6 pb-5 text-xs text-faint",
						children: "Ano lectivo 2026 · Angola"
					})
				]
			}),
			menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "drawer-backdrop",
					"aria-label": "Fechar menu",
					onClick: () => setMenu(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "drawer-panel",
					role: "dialog",
					"aria-label": "Menu",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pr-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, { orgName: edu.settings.orgName }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "grid size-11 place-items-center rounded-control text-ink",
							"aria-label": "Fechar",
							onClick: () => setMenu(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "size-5",
								"aria-hidden": "true"
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLinks, { onNavigate: () => setMenu(false) })]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sticky top-0 z-20 border-b border-line bg-paper",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6 lg:px-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "grid size-11 place-items-center rounded-control text-ink hover:bg-surface lg:hidden",
								"aria-label": "Abrir menu",
								onClick: () => setMenu(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
									className: "size-5",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "min-w-0 lg:hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-semibold",
									children: "EduLivros"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative ml-auto hidden min-w-0 flex-1 sm:ml-0 sm:block sm:max-w-xl",
								ref: searchRef,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchField, {
									query: edu.query,
									onChange: (value) => {
										edu.setQuery(value);
										setSearchOpen(true);
									},
									onFocus: () => setSearchOpen(true)
								}), searchOpen && edu.query.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchResults, {
									hasResults,
									results,
									onPick: (value) => {
										edu.setQuery(value);
										setSearchOpen(false);
									}
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ml-auto grid size-11 place-items-center rounded-control text-ink hover:bg-surface sm:ml-0",
								"aria-label": edu.settings.theme === "dark" ? "Activar modo claro" : "Activar modo escuro",
								onClick: () => edu.updateSettings({ theme: edu.settings.theme === "dark" ? "light" : "dark" }),
								children: edu.settings.theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
									className: "size-5",
									strokeWidth: 1.75,
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
									className: "size-5",
									strokeWidth: 1.75,
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								ref: notesRef,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "relative grid size-11 place-items-center rounded-control text-ink hover:bg-surface",
									"aria-label": notes.length ? `Notificações, ${notes.length} pendentes` : "Notificações",
									"aria-expanded": notesOpen,
									onClick: () => {
										setNotesOpen((open) => !open);
										setProfileOpen(false);
										setSearchOpen(false);
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
										className: "size-5",
										strokeWidth: 1.75,
										"aria-hidden": "true"
									}), notes.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-2 right-2 size-2 rounded-full bg-danger" }) : null]
								}), notesOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "popover p-2",
									role: "region",
									"aria-label": "Notificações",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "px-3 py-2 text-sm font-medium",
										children: "Notificações"
									}), notes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "px-3 pb-3 text-sm text-muted",
										children: "Nenhum alerta no momento."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "max-h-80 overflow-auto",
										children: notes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: note.to,
											className: "block rounded-control px-3 py-2 hover:bg-paper",
											onClick: () => setNotesOpen(false),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-sm font-medium",
												children: note.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block truncate text-sm text-muted",
												children: note.detail
											})]
										}) }, note.id))
									})]
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								ref: profileRef,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "flex h-11 items-center gap-2 rounded-control pr-2 pl-1 hover:bg-surface",
									"aria-expanded": profileOpen,
									"aria-label": "Perfil da coordenação",
									onClick: () => {
										setProfileOpen((open) => !open);
										setNotesOpen(false);
										setSearchOpen(false);
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-9 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary-ink",
										children: initials(edu.settings.owner)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "hidden text-left md:block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-sm leading-tight font-medium",
											children: edu.settings.owner
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs leading-tight text-muted",
											children: "Coordenação"
										})]
									})]
								}), profileOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "popover p-4",
									role: "region",
									"aria-label": "Perfil",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-medium",
											children: edu.settings.owner
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted",
											children: edu.settings.email
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted",
											children: edu.settings.orgName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/configuracoes",
											className: "mt-4 inline-flex h-11 items-center text-sm font-medium text-primary",
											onClick: () => setProfileOpen(false),
											children: "Abrir configurações"
										})
									]
								}) : null]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 pb-3 sm:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							ref: searchRef,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchField, {
								query: edu.query,
								onChange: (value) => {
									edu.setQuery(value);
									setSearchOpen(true);
								},
								onFocus: () => setSearchOpen(true)
							}), searchOpen && edu.query.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchResults, {
								hasResults,
								results,
								onPick: (value) => {
									edu.setQuery(value);
									setSearchOpen(false);
								}
							}) : null]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8",
					children
				})]
			})
		]
	});
}
function SearchField({ query, onChange, onFocus }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "relative block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Buscar livros, alunos ou instituições"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
				className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: query,
				onChange: (event) => onChange(event.target.value),
				onFocus,
				placeholder: "Buscar livros, alunos ou instituições",
				className: "h-11 w-full rounded-control border border-line bg-surface pr-3 pl-10 text-sm text-ink outline-none placeholder:text-faint focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
			})
		]
	});
}
function SearchResults({ results, hasResults, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "popover overflow-hidden p-2",
		role: "listbox",
		"aria-label": "Resultados da busca",
		children: !hasResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 py-3 text-sm text-muted",
			children: "Nenhum resultado para essa busca."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-h-96 overflow-auto",
			children: [
				results.books.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
					label: "Livros",
					children: results.books.map((book) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/livros",
						className: "block rounded-control px-3 py-2 hover:bg-paper",
						onClick: () => onPick(book.title),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium",
							children: book.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm text-muted",
							children: book.author
						})]
					}, book.id))
				}) : null,
				results.students.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
					label: "Alunos",
					children: results.students.map((student) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/alunos",
						className: "block rounded-control px-3 py-2 hover:bg-paper",
						onClick: () => onPick(student.name),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium",
							children: student.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm text-muted",
							children: student.level
						})]
					}, student.id))
				}) : null,
				results.institutions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
					label: "Instituições",
					children: results.institutions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/instituicoes",
						className: "block rounded-control px-3 py-2 hover:bg-paper",
						onClick: () => onPick(item.name),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium",
							children: item.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm text-muted",
							children: item.city
						})]
					}, item.id))
				}) : null
			]
		})
	});
}
function Group({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 py-1 text-xs font-medium text-faint",
			children: label
		}), children]
	});
}
var styles_default = "/assets/styles-1wIuGwnA.css";
var APP_NAME = "EduLivros";
var Route$7 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "EduLivros — distribuição de livros para escolas e universidades em Angola."
			},
			{
				name: "theme-color",
				content: "#f4f7fb"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "pt-AO",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: "(function(){try{var r=localStorage.getItem(\"edulivros.v2\");if(!r)return;var s=JSON.parse(r);if(s&&s.settings&&s.settings.theme===\"dark\")document.documentElement.classList.add(\"dark\");}catch(e){}})();" } })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "font-sans antialiased",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EduProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	})
});
var $$splitComponentImporter$6 = () => import("./routes-B5BPyOcy.mjs");
var Route$6 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Dashboard · EduLivros" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./alunos-D0QhkUrZ.mjs");
var Route$5 = createFileRoute("/alunos")({
	head: () => ({ meta: [{ title: "Alunos · EduLivros" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./configuracoes-CkXwdhHq.mjs");
var Route$4 = createFileRoute("/configuracoes")({
	head: () => ({ meta: [{ title: "Configurações · EduLivros" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./distribuicao-CKT0RTWv.mjs");
var Route$3 = createFileRoute("/distribuicao")({
	head: () => ({ meta: [{ title: "Distribuição · EduLivros" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./instituicoes-B-eyNXOL.mjs");
var Route$2 = createFileRoute("/instituicoes")({
	head: () => ({ meta: [{ title: "Instituições · EduLivros" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./livros-DJjL0sCJ.mjs");
var Route$1 = createFileRoute("/livros")({
	head: () => ({ meta: [{ title: "Livros · EduLivros" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./relatorios-DvsjR24S.mjs");
var Route = createFileRoute("/relatorios")({
	head: () => ({ meta: [{ title: "Relatórios · EduLivros" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$6.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$7
	}),
	AlunosRoute: Route$5.update({
		id: "/alunos",
		path: "/alunos",
		getParentRoute: () => Route$7
	}),
	ConfiguracoesRoute: Route$4.update({
		id: "/configuracoes",
		path: "/configuracoes",
		getParentRoute: () => Route$7
	}),
	DistribuicaoRoute: Route$3.update({
		id: "/distribuicao",
		path: "/distribuicao",
		getParentRoute: () => Route$7
	}),
	InstituicoesRoute: Route$2.update({
		id: "/instituicoes",
		path: "/instituicoes",
		getParentRoute: () => Route$7
	}),
	LivrosRoute: Route$1.update({
		id: "/livros",
		path: "/livros",
		getParentRoute: () => Route$7
	}),
	RelatoriosRoute: Route.update({
		id: "/relatorios",
		path: "/relatorios",
		getParentRoute: () => Route$7
	})
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { useToday as a, availableCopies as c, loanStatus as d, matchesQuery as f, useLongDate as i, formatDate as l, cn as n, useEdu as o, monogram as p, useGreeting as r, CATEGORIES as s, router_exports as t, formatIsbn as u };
