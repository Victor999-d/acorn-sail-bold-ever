export const CATEGORIES = [
  "Exatas",
  "Humanas",
  "Ciências",
  "Literatura",
  "Tecnologia",
  "Didático",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const TONES = ["azure", "navy", "mist", "sea", "ink", "slate"] as const;
export type Tone = (typeof TONES)[number];

export type Book = {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publisher: string;
  quantity: number;
  category: Category;
  tone: Tone;
};

export type Institution = {
  id: string;
  name: string;
  kind: "Escola" | "Universidade";
  city: string;
  state: string;
};

export type Student = {
  id: string;
  name: string;
  institutionId: string;
  level: string;
};

export type Loan = {
  id: string;
  bookId: string;
  studentId: string;
  date: string;
  due: string;
  returned: boolean;
};

export type Settings = {
  orgName: string;
  owner: string;
  email: string;
  notifyOverdue: boolean;
  notifyStock: boolean;
  theme: "light" | "dark";
};

export type AppState = {
  books: Book[];
  students: Student[];
  institutions: Institution[];
  loans: Loan[];
  settings: Settings;
};

export type FieldErrors = Record<string, string>;

export type BookInput = {
  title: string;
  author: string;
  isbn: string;
  publisher: string;
  quantity: string;
  category: string;
};

export type StudentInput = {
  name: string;
  institutionId: string;
  level: string;
};

export type InstitutionInput = {
  name: string;
  kind: string;
  city: string;
  state: string;
};

export type LoanInput = {
  bookId: string;
  studentId: string;
  due: string;
};

const SEED: AppState = {
  settings: {
    orgName: "Rede EduLivros",
    owner: "Nádia Manuel",
    email: "coordenacao@edulivros.co.ao",
    notifyOverdue: true,
    notifyStock: true,
    theme: "light",
  },
  institutions: [
    { id: "i1", name: "Liceu da Mutamba", kind: "Escola", city: "Luanda", state: "Luanda" },
    { id: "i2", name: "Universidade do Planalto", kind: "Universidade", city: "Huambo", state: "Huambo" },
    {
      id: "i3",
      name: "Instituto Médio de Benguela",
      kind: "Escola",
      city: "Benguela",
      state: "Benguela",
    },
    {
      id: "i4",
      name: "Instituto Superior de Lubango",
      kind: "Universidade",
      city: "Lubango",
      state: "Huíla",
    },
  ],
  students: [
    { id: "s1", name: "Helena Domingos", institutionId: "i1", level: "11.ª classe" },
    { id: "s2", name: "Pedro Kapingana", institutionId: "i1", level: "12.ª classe" },
    { id: "s3", name: "Ana Luísa Costa", institutionId: "i2", level: "Licenciatura" },
    { id: "s4", name: "João Sebastião", institutionId: "i2", level: "Licenciatura" },
    { id: "s5", name: "Beatriz Nogueira", institutionId: "i3", level: "10.ª classe" },
    { id: "s6", name: "Lucas Muongo", institutionId: "i3", level: "9.ª classe" },
    { id: "s7", name: "Camila Faria", institutionId: "i4", level: "Licenciatura" },
    { id: "s8", name: "Rafael Kiala", institutionId: "i4", level: "Licenciatura" },
    { id: "s9", name: "Marina Teixeira", institutionId: "i1", level: "10.ª classe" },
    { id: "s10", name: "Dário Sassoma", institutionId: "i2", level: "Mestrado" },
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
      tone: "azure",
    },
    {
      id: "b2",
      title: "História de Angola",
      author: "João Silveira",
      isbn: "9788500123487",
      publisher: "Mayamba",
      quantity: 18,
      category: "Humanas",
      tone: "navy",
    },
    {
      id: "b3",
      title: "Biologia Celular",
      author: "Ana Costa",
      isbn: "9788522129081",
      publisher: "Texto Editores",
      quantity: 30,
      category: "Ciências",
      tone: "sea",
    },
    {
      id: "b4",
      title: "Introdução à Programação",
      author: "Paula Ribeiro",
      isbn: "9788575224560",
      publisher: "Plural Editores",
      quantity: 6,
      category: "Tecnologia",
      tone: "ink",
    },
    {
      id: "b5",
      title: "Literatura Angolana",
      author: "Beatriz Nunes",
      isbn: "9788535912348",
      publisher: "Chá de Caxinde",
      quantity: 15,
      category: "Literatura",
      tone: "mist",
    },
    {
      id: "b6",
      title: "Geografia de Angola",
      author: "Carlos Mendes",
      isbn: "9788547221096",
      publisher: "Texto Editores",
      quantity: 20,
      category: "Humanas",
      tone: "slate",
    },
    {
      id: "b7",
      title: "Química Orgânica",
      author: "Helena Duarte",
      isbn: "9788521612340",
      publisher: "Plural Editores",
      quantity: 4,
      category: "Ciências",
      tone: "azure",
    },
    {
      id: "b8",
      title: "Produção de Texto",
      author: "Rafael Moura",
      isbn: "9788532309871",
      publisher: "Mayamba",
      quantity: 16,
      category: "Didático",
      tone: "navy",
    },
  ],
  loans: [
    { id: "l1", bookId: "b1", studentId: "s1", date: "2026-09-02", due: "2026-10-02", returned: false },
    { id: "l2", bookId: "b2", studentId: "s3", date: "2026-09-18", due: "2026-11-18", returned: false },
    { id: "l3", bookId: "b3", studentId: "s5", date: "2026-08-20", due: "2026-09-20", returned: true },
    { id: "l4", bookId: "b4", studentId: "s6", date: "2026-10-01", due: "2026-10-10", returned: false },
    { id: "l5", bookId: "b7", studentId: "s7", date: "2026-10-05", due: "2026-11-05", returned: false },
    { id: "l6", bookId: "b7", studentId: "s4", date: "2026-10-06", due: "2026-11-06", returned: false },
    { id: "l7", bookId: "b6", studentId: "s2", date: "2026-09-28", due: "2026-10-28", returned: false },
    { id: "l8", bookId: "b5", studentId: "s9", date: "2026-07-12", due: "2026-08-12", returned: true },
    { id: "l9", bookId: "b8", studentId: "s10", date: "2026-10-08", due: "2026-12-08", returned: false },
    { id: "l10", bookId: "b4", studentId: "s8", date: "2026-09-01", due: "2026-09-30", returned: false },
    { id: "l11", bookId: "b3", studentId: "s2", date: "2026-10-12", due: "2026-11-30", returned: false },
    { id: "l12", bookId: "b1", studentId: "s9", date: "2026-10-14", due: "2026-11-14", returned: false },
  ],
};

export function seedState(): AppState {
  return structuredClone(SEED);
}

export function isbnKey(value: string) {
  return value.replace(/[^0-9Xx]/g, "").toUpperCase();
}

export function formatIsbn(isbn: string) {
  const digits = isbnKey(isbn);
  if (digits.length !== 13) return isbn;
  return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5, 9)}-${digits.slice(9, 12)}-${digits.slice(12)}`;
}

export function formatDate(iso: string) {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  return `${day}/${month}/${year}`;
}

export function availableCopies(book: Book, loans: Loan[]) {
  const out = loans.filter((loan) => loan.bookId === book.id && !loan.returned).length;
  return Math.max(0, book.quantity - out);
}

export type LoanStatus = "Devolvido" | "Atrasado" | "Ativo";

export function loanStatus(loan: Pick<Loan, "returned" | "due">, today: string): LoanStatus {
  if (loan.returned) return "Devolvido";
  if (loan.due < today) return "Atrasado";
  return "Ativo";
}

export function matchesQuery(value: string, query: string) {
  const needle = query.trim().toLocaleLowerCase("pt-AO");
  if (!needle) return true;
  return value.toLocaleLowerCase("pt-AO").includes(needle);
}

export function monogram(title: string) {
  const skip = new Set(["de", "da", "do", "das", "dos", "e", "a", "o", "à", "em"]);
  const parts = title
    .split(/\s+/)
    .map((part) => part.trim())
    .filter((part) => part && !skip.has(part.toLocaleLowerCase("pt-AO")));
  const letters = `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`;
  return letters.toLocaleUpperCase("pt-AO") || "ED";
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "EL";
  const last = parts.length > 1 ? parts[parts.length - 1] : "";
  return `${parts[0]?.[0] ?? ""}${last?.[0] ?? ""}`.toLocaleUpperCase("pt-AO");
}

export function validateBook(input: BookInput, books: Book[], ignoreId?: string): FieldErrors {
  const errors: FieldErrors = {};
  if (input.title.trim().length < 2) errors.title = "Informe o título.";
  else if (input.title.trim().length > 140) errors.title = "Título longo demais.";
  if (input.author.trim().length < 2) errors.author = "Informe o autor.";
  else if (input.author.trim().length > 80) errors.author = "Nome longo demais.";
  const key = isbnKey(input.isbn);
  if (key.length !== 10 && key.length !== 13) errors.isbn = "Use um ISBN com 10 ou 13 dígitos.";
  else if (books.some((book) => book.id !== ignoreId && isbnKey(book.isbn) === key)) {
    errors.isbn = "Este ISBN já está no acervo.";
  }
  if (input.publisher.trim().length < 2) errors.publisher = "Informe a editora.";
  else if (input.publisher.trim().length > 80) errors.publisher = "Nome longo demais.";
  if (!/^\d+$/.test(input.quantity.trim())) errors.quantity = "Informe um número inteiro.";
  else {
    const quantity = Number(input.quantity);
    if (quantity < 1 || quantity > 9999) errors.quantity = "Use uma quantidade entre 1 e 9999.";
  }
  if (!CATEGORIES.includes(input.category as Category)) errors.category = "Escolha uma categoria.";
  return errors;
}

export function validateStudent(input: StudentInput, institutions: Institution[]): FieldErrors {
  const errors: FieldErrors = {};
  if (input.name.trim().length < 3) errors.name = "Informe o nome do aluno.";
  else if (input.name.trim().length > 80) errors.name = "Nome longo demais.";
  if (!institutions.some((item) => item.id === input.institutionId)) {
    errors.institutionId = "Escolha a instituição.";
  }
  if (input.level.trim().length < 2) errors.level = "Informe a classe ou o curso.";
  else if (input.level.trim().length > 40) errors.level = "Texto longo demais.";
  return errors;
}

export function validateInstitution(input: InstitutionInput): FieldErrors {
  const errors: FieldErrors = {};
  if (input.name.trim().length < 3) errors.name = "Informe o nome da instituição.";
  else if (input.name.trim().length > 80) errors.name = "Nome longo demais.";
  if (input.kind !== "Escola" && input.kind !== "Universidade") errors.kind = "Escolha o tipo.";
  if (input.city.trim().length < 2) errors.city = "Informe a cidade.";
  else if (input.city.trim().length > 60) errors.city = "Cidade longa demais.";
  if (!/^[\p{L}\s.'-]{2,40}$/u.test(input.state.trim())) errors.state = "Informe a província.";
  return errors;
}

export function validateLoan(input: LoanInput, state: AppState, today: string): FieldErrors {
  const errors: FieldErrors = {};
  const book = state.books.find((item) => item.id === input.bookId);
  const student = state.students.find((item) => item.id === input.studentId);
  if (!book) errors.bookId = "Escolha um livro.";
  else if (availableCopies(book, state.loans) < 1) errors.bookId = "Não há exemplares disponíveis.";
  if (!student) errors.studentId = "Escolha um aluno.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.due)) errors.due = "Informe a data de devolução.";
  else if (input.due < today) errors.due = "A devolução não pode ser anterior a hoje.";
  if (book && student) {
    const open = state.loans.some(
      (loan) => loan.bookId === book.id && loan.studentId === student.id && !loan.returned,
    );
    if (open) errors.studentId = "Este aluno já está com um exemplar deste título.";
  }
  return errors;
}

export function isAppState(value: unknown): value is AppState {
  if (!value || typeof value !== "object") return false;
  const data = value as AppState;
  const ok =
    Array.isArray(data.books) &&
    Array.isArray(data.students) &&
    Array.isArray(data.institutions) &&
    Array.isArray(data.loans) &&
    !!data.settings &&
    typeof data.settings.orgName === "string" &&
    typeof data.settings.owner === "string";
  if (!ok) return false;
  if (data.settings.theme !== "light" && data.settings.theme !== "dark") data.settings.theme = "light";
  return true;
}

export function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-3)}`;
}
