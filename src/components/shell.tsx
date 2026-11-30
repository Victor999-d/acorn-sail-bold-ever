import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowRightLeft,
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  LayoutDashboard,
  Library,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Moon,
  Search,
  Settings,
  Sun,
  Users,
  X,
} from "lucide-react";
import { useEdu } from "@/lib/edu-store";
import { availableCopies, initials, loanStatus, matchesQuery } from "@/lib/model";
import { useToday } from "@/lib/use-today";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/instituicoes", label: "Instituições", icon: Building2 },
  { to: "/livros", label: "Livros", icon: Library },
  { to: "/alunos", label: "Alunos", icon: Users },
  { to: "/distribuicao", label: "Distribuição", icon: ArrowRightLeft },
  { to: "/relatorios", label: "Relatórios", icon: BarChart3 },
] as const;

function NavLinks({ onNavigate, collapsed = false }: { onNavigate?: () => void; collapsed?: boolean }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const settingsActive = pathname === "/configuracoes";

  return (
    <nav className="flex flex-1 flex-col gap-1 px-3 pb-4" aria-label="Principal">
      {NAV.map((item) => {
        const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
        const Icon = item.icon;
        return (
          <Link
            key={item.to}
            to={item.to}
            aria-current={active ? "page" : undefined}
            onClick={onNavigate}
            className={cn(
              "nav-link flex h-11 items-center gap-3 rounded-control px-3 text-sm font-medium transition-colors duration-150",
              active ? "bg-primary-soft text-primary-ink" : "text-muted hover:bg-paper hover:text-ink",
            )}
          >
            <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            {!collapsed ? <span>{item.label}</span> : <span className="sr-only">{item.label}</span>}
          </Link>
        );
      })}
      <Link
        to="/configuracoes"
        aria-current={settingsActive ? "page" : undefined}
        onClick={onNavigate}
        className={cn(
          "nav-link mt-auto flex h-11 items-center gap-3 rounded-control px-3 text-sm font-medium transition-colors duration-150",
          settingsActive ? "bg-primary-soft text-primary-ink" : "text-muted hover:bg-paper hover:text-ink",
        )}
      >
        <Settings className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        {!collapsed ? <span>Configurações</span> : <span className="sr-only">Configurações</span>}
      </Link>
    </nav>
  );
}

function Brand({ orgName, collapsed = false }: { orgName: string; collapsed?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-5 py-5">
      <span className="grid size-10 shrink-0 place-items-center rounded-control bg-primary text-on-primary">
        <BookOpen className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </span>
      {!collapsed ? <span className="min-w-0">
        <span className="block text-base font-semibold tracking-tight text-ink">EduLivros</span>
        <span className="block truncate text-xs text-muted">{orgName}</span>
      </span> : <span className="sr-only">EduLivros · {orgName}</span>}
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const edu = useEdu();
  const today = useToday();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [menu, setMenu] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const notesRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenu(false);
    setNotesOpen(false);
    setProfileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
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

  const notes = useMemo(() => {
    const items: { id: string; title: string; detail: string; to: "/" | "/livros" | "/distribuicao" }[] = [];
    if (edu.settings.notifyOverdue) {
      for (const loan of edu.loans) {
        if (loanStatus(loan, today) !== "Atrasado") continue;
        const book = edu.books.find((item) => item.id === loan.bookId);
        const student = edu.students.find((item) => item.id === loan.studentId);
        if (!book || !student) continue;
        items.push({
          id: loan.id,
          title: "Devolução atrasada",
          detail: `${student.name} · ${book.title}`,
          to: "/distribuicao",
        });
      }
    }
    if (edu.settings.notifyStock) {
      for (const book of edu.books) {
        const available = availableCopies(book, edu.loans);
        if (available > 2) continue;
        items.push({
          id: `stock-${book.id}`,
          title: available === 0 ? "Título esgotado" : "Estoque baixo",
          detail: `${book.title} · ${available} disponível${available === 1 ? "" : "is"}`,
          to: "/livros",
        });
      }
    }
    return items;
  }, [edu.books, edu.loans, edu.settings.notifyOverdue, edu.settings.notifyStock, edu.students, today]);

  const results = useMemo(() => {
    const q = edu.query.trim();
    if (q.length < 1) return { books: [], students: [], institutions: [] };
    return {
      books: edu.books.filter((book) => matchesQuery(`${book.title} ${book.author} ${book.isbn}`, q)).slice(0, 4),
      students: edu.students.filter((student) => matchesQuery(student.name, q)).slice(0, 4),
      institutions: edu.institutions
        .filter((item) => matchesQuery(`${item.name} ${item.city}`, q))
        .slice(0, 3),
    };
  }, [edu.books, edu.institutions, edu.query, edu.students]);

  const hasResults = results.books.length + results.students.length + results.institutions.length > 0;

  return (
    <div className="min-h-screen bg-paper text-ink lg:flex">
      <aside className={cn("sidebar sticky top-0 hidden h-screen shrink-0 flex-col border-r border-line bg-surface lg:flex", sidebarCollapsed ? "w-[76px]" : "w-64")}>
        <div className={cn("flex items-center", sidebarCollapsed ? "justify-center px-2" : "justify-between")}>
          <Brand orgName={edu.settings.orgName} collapsed={sidebarCollapsed} />
          <button type="button" className="sidebar-toggle mb-1 mr-2 grid size-9 shrink-0 place-items-center rounded-lg text-muted hover:bg-paper hover:text-ink" aria-label={sidebarCollapsed ? "Expandir menu lateral" : "Recolher menu lateral"} title={sidebarCollapsed ? "Expandir menu" : "Recolher menu"} onClick={() => setSidebarCollapsed((value) => !value)}>
            {sidebarCollapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
          </button>
        </div>
        <NavLinks collapsed={sidebarCollapsed} />
        {!sidebarCollapsed ? <p className="px-6 pb-5 text-xs text-faint">Ano lectivo 2026 · Angola</p> : <p className="sr-only">Ano lectivo 2026 · Angola</p>}
      </aside>

      {menu ? (
        <div className="lg:hidden">
          <button type="button" className="drawer-backdrop" aria-label="Fechar menu" onClick={() => setMenu(false)} />
          <div className="drawer-panel" role="dialog" aria-label="Menu">
            <div className="flex items-center justify-between pr-2">
              <Brand orgName={edu.settings.orgName} />
              <button
                type="button"
                className="grid size-11 place-items-center rounded-control text-ink"
                aria-label="Fechar"
                onClick={() => setMenu(false)}
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <NavLinks onNavigate={() => setMenu(false)} />
          </div>
        </div>
      ) : null}

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 border-b border-line bg-paper">
          <div className="flex items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6 lg:px-8">
            <button
              type="button"
              className="grid size-11 place-items-center rounded-control text-ink hover:bg-surface lg:hidden"
              aria-label="Abrir menu"
              onClick={() => setMenu(true)}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
            <div className="min-w-0 lg:hidden">
              <p className="truncate text-sm font-semibold">EduLivros</p>
            </div>

            <div className="relative ml-auto hidden min-w-0 flex-1 sm:ml-0 sm:block sm:max-w-xl" ref={searchRef}>
              <SearchField
                query={edu.query}
                onChange={(value) => {
                  edu.setQuery(value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
              />
              {searchOpen && edu.query.trim() ? (
                <SearchResults
                  hasResults={hasResults}
                  results={results}
                  onPick={(value) => {
                    edu.setQuery(value);
                    setSearchOpen(false);
                  }}
                />
              ) : null}
            </div>

            <button
              type="button"
              className="ml-auto grid size-11 place-items-center rounded-control text-ink hover:bg-surface sm:ml-0"
              aria-label={edu.settings.theme === "dark" ? "Activar modo claro" : "Activar modo escuro"}
              onClick={() =>
                edu.updateSettings({ theme: edu.settings.theme === "dark" ? "light" : "dark" })
              }
            >
              {edu.settings.theme === "dark" ? (
                <Sun className="size-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon className="size-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            <div className="relative" ref={notesRef}>
              <button
                type="button"
                className="relative grid size-11 place-items-center rounded-control text-ink hover:bg-surface"
                aria-label={notes.length ? `Notificações, ${notes.length} pendentes` : "Notificações"}
                aria-expanded={notesOpen}
                onClick={() => {
                  setNotesOpen((open) => !open);
                  setProfileOpen(false);
                  setSearchOpen(false);
                }}
              >
                <Bell className="size-5" strokeWidth={1.75} aria-hidden="true" />
                {notes.length > 0 ? <span className="absolute top-2 right-2 size-2 rounded-full bg-danger" /> : null}
              </button>
              {notesOpen ? (
                <div className="popover p-2" role="region" aria-label="Notificações">
                  <p className="px-3 py-2 text-sm font-medium">Notificações</p>
                  {notes.length === 0 ? (
                    <p className="px-3 pb-3 text-sm text-muted">Nenhum alerta no momento.</p>
                  ) : (
                    <ul className="max-h-80 overflow-auto">
                      {notes.map((note) => (
                        <li key={note.id}>
                          <Link
                            to={note.to}
                            className="block rounded-control px-3 py-2 hover:bg-paper"
                            onClick={() => setNotesOpen(false)}
                          >
                            <span className="block text-sm font-medium">{note.title}</span>
                            <span className="block truncate text-sm text-muted">{note.detail}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : null}
            </div>

            <div className="relative" ref={profileRef}>
              <button
                type="button"
                className="flex h-11 items-center gap-2 rounded-control pr-2 pl-1 hover:bg-surface"
                aria-expanded={profileOpen}
                aria-label="Perfil da coordenação"
                onClick={() => {
                  setProfileOpen((open) => !open);
                  setNotesOpen(false);
                  setSearchOpen(false);
                }}
              >
                <span className="grid size-9 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary-ink">
                  {initials(edu.settings.owner)}
                </span>
                <span className="hidden text-left md:block">
                  <span className="block text-sm leading-tight font-medium">{edu.settings.owner}</span>
                  <span className="block text-xs leading-tight text-muted">Coordenação</span>
                </span>
              </button>
              {profileOpen ? (
                <div className="popover p-4" role="region" aria-label="Perfil">
                  <p className="font-medium">{edu.settings.owner}</p>
                  <p className="mt-1 text-sm text-muted">{edu.settings.email}</p>
                  <p className="mt-1 text-sm text-muted">{edu.settings.orgName}</p>
                  <Link
                    to="/configuracoes"
                    className="mt-4 inline-flex h-11 items-center text-sm font-medium text-primary"
                    onClick={() => setProfileOpen(false)}
                  >
                    Abrir configurações
                  </Link>
                </div>
              ) : null}
            </div>
          </div>

          <div className="px-4 pb-3 sm:hidden">
            <div className="relative" ref={searchRef}>
              <SearchField
                query={edu.query}
                onChange={(value) => {
                  edu.setQuery(value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
              />
              {searchOpen && edu.query.trim() ? (
                <SearchResults
                  hasResults={hasResults}
                  results={results}
                  onPick={(value) => {
                    edu.setQuery(value);
                    setSearchOpen(false);
                  }}
                />
              ) : null}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}

function SearchField({
  query,
  onChange,
  onFocus,
}: {
  query: string;
  onChange: (value: string) => void;
  onFocus: () => void;
}) {
  return (
    <label className="relative block">
      <span className="sr-only">Buscar livros, alunos ou instituições</span>
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint"
        aria-hidden="true"
      />
      <input
        value={query}
        onChange={(event) => onChange(event.target.value)}
        onFocus={onFocus}
        placeholder="Buscar livros, alunos ou instituições"
        className="h-11 w-full rounded-control border border-line bg-surface pr-3 pl-10 text-sm text-ink outline-none placeholder:text-faint focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
      />
    </label>
  );
}

function SearchResults({
  results,
  hasResults,
  onPick,
}: {
  results: {
    books: { id: string; title: string; author: string }[];
    students: { id: string; name: string; level: string }[];
    institutions: { id: string; name: string; city: string }[];
  };
  hasResults: boolean;
  onPick: (value: string) => void;
}) {
  return (
    <div className="popover overflow-hidden p-2" role="listbox" aria-label="Resultados da busca">
      {!hasResults ? (
        <p className="px-3 py-3 text-sm text-muted">Nenhum resultado para essa busca.</p>
      ) : (
        <div className="max-h-96 overflow-auto">
          {results.books.length > 0 ? (
            <Group label="Livros">
              {results.books.map((book) => (
                <Link
                  key={book.id}
                  to="/livros"
                  className="block rounded-control px-3 py-2 hover:bg-paper"
                  onClick={() => onPick(book.title)}
                >
                  <span className="block text-sm font-medium">{book.title}</span>
                  <span className="block text-sm text-muted">{book.author}</span>
                </Link>
              ))}
            </Group>
          ) : null}
          {results.students.length > 0 ? (
            <Group label="Alunos">
              {results.students.map((student) => (
                <Link
                  key={student.id}
                  to="/alunos"
                  className="block rounded-control px-3 py-2 hover:bg-paper"
                  onClick={() => onPick(student.name)}
                >
                  <span className="block text-sm font-medium">{student.name}</span>
                  <span className="block text-sm text-muted">{student.level}</span>
                </Link>
              ))}
            </Group>
          ) : null}
          {results.institutions.length > 0 ? (
            <Group label="Instituições">
              {results.institutions.map((item) => (
                <Link
                  key={item.id}
                  to="/instituicoes"
                  className="block rounded-control px-3 py-2 hover:bg-paper"
                  onClick={() => onPick(item.name)}
                >
                  <span className="block text-sm font-medium">{item.name}</span>
                  <span className="block text-sm text-muted">{item.city}</span>
                </Link>
              ))}
            </Group>
          ) : null}
        </div>
      )}
    </div>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mb-1">
      <p className="px-3 py-1 text-xs font-medium text-faint">{label}</p>
      {children}
    </div>
  );
}
