import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  isAppState,
  seedState,
  uid,
  validateBook,
  validateInstitution,
  validateLoan,
  validateStudent,
  type AppState,
  type Book,
  type BookInput,
  type Category,
  type FieldErrors,
  type Institution,
  type InstitutionInput,
  type LoanInput,
  type Settings,
  type Student,
  type StudentInput,
  TONES,
} from "@/lib/model";

const STORAGE_KEY = "edulivros.v2";

type Ok = { ok: true };
type Fail = { ok: false; errors: FieldErrors };

type EduContextValue = AppState & {
  query: string;
  setQuery: (query: string) => void;
  addBook: (input: BookInput) => Ok | Fail;
  addStudent: (input: StudentInput) => Ok | Fail;
  addInstitution: (input: InstitutionInput) => Ok | Fail;
  addLoan: (input: LoanInput, today: string) => Ok | Fail;
  returnLoan: (id: string) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  reset: () => void;
};

const EduContext = createContext<EduContextValue | null>(null);

function readSaved(): AppState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isAppState(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function EduProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(seedState);
  const [hydrated, setHydrated] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const saved = readSaved();
    if (saved) setState(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const dark = state.settings.theme === "dark";
    document.documentElement.classList.toggle("dark", dark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0e141d" : "#f4f7fb");
  }, [state.settings.theme, hydrated]);

  const value: EduContextValue = {
    ...state,
    query,
    setQuery,
    addBook(input) {
      const errors = validateBook(input, state.books);
      if (Object.keys(errors).length > 0) return { ok: false, errors };
      const book: Book = {
        id: uid("b"),
        title: input.title.trim(),
        author: input.author.trim(),
        isbn: input.isbn.replace(/[^0-9Xx]/g, "").toUpperCase(),
        publisher: input.publisher.trim(),
        quantity: Number(input.quantity),
        category: input.category as Category,
        tone: TONES[state.books.length % TONES.length] ?? "azure",
      };
      setState((current) => ({ ...current, books: [book, ...current.books] }));
      return { ok: true };
    },
    addStudent(input) {
      const errors = validateStudent(input, state.institutions);
      if (Object.keys(errors).length > 0) return { ok: false, errors };
      const student: Student = {
        id: uid("s"),
        name: input.name.trim(),
        institutionId: input.institutionId,
        level: input.level.trim(),
      };
      setState((current) => ({ ...current, students: [student, ...current.students] }));
      return { ok: true };
    },
    addInstitution(input) {
      const errors = validateInstitution(input);
      if (Object.keys(errors).length > 0) return { ok: false, errors };
      const institution: Institution = {
        id: uid("i"),
        name: input.name.trim(),
        kind: input.kind as Institution["kind"],
        city: input.city.trim(),
        state: input.state.trim(),
      };
      setState((current) => ({
        ...current,
        institutions: [...current.institutions, institution],
      }));
      return { ok: true };
    },
    addLoan(input, today) {
      const errors = validateLoan(input, state, today);
      if (Object.keys(errors).length > 0) return { ok: false, errors };
      const loan = {
        id: uid("l"),
        bookId: input.bookId,
        studentId: input.studentId,
        date: today,
        due: input.due,
        returned: false,
      };
      setState((current) => ({ ...current, loans: [loan, ...current.loans] }));
      return { ok: true };
    },
    returnLoan(id) {
      setState((current) => ({
        ...current,
        loans: current.loans.map((loan) => (loan.id === id ? { ...loan, returned: true } : loan)),
      }));
    },
    updateSettings(patch) {
      setState((current) => ({ ...current, settings: { ...current.settings, ...patch } }));
    },
    reset() {
      setState(seedState());
      setQuery("");
    },
  };

  return <EduContext.Provider value={value}>{children}</EduContext.Provider>;
}

export function useEdu() {
  const context = useContext(EduContext);
  if (!context) throw new Error("EduLivros não está disponível nesta tela.");
  return context;
}
