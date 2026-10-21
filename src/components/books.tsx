import { useState, type FormEvent, type ReactNode } from "react";
import { BookCover } from "@/components/book-cover";
import { EmptyState, Field, Panel, PrimaryButton, SectionTitle, SelectInput, StockBadge, TextInput } from "@/components/ui";
import { useEdu } from "@/lib/edu-store";
import { availableCopies, CATEGORIES, formatIsbn, matchesQuery, type Book, type FieldErrors } from "@/lib/model";

const EMPTY = {
  title: "",
  author: "",
  isbn: "",
  publisher: "",
  quantity: "",
  category: "",
};

export function BookForm() {
  const { addBook } = useEdu();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  function set<K extends keyof typeof EMPTY>(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setMessage("");
  }

  function onSubmit(event: FormEvent) {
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

  return (
    <Panel>
      <h2 className="text-lg font-semibold tracking-tight">Cadastrar livro</h2>
      <p className="mt-1 text-sm text-muted">Inclua um título novo no catálogo da rede.</p>
      <form className="mt-5 flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <Field label="Título" error={errors.title}>
          <TextInput
            value={values.title}
            onChange={(event) => set("title", event.target.value)}
            placeholder="Nome do livro"
            autoComplete="off"
          />
        </Field>
        <Field label="Autor" error={errors.author}>
          <TextInput
            value={values.author}
            onChange={(event) => set("author", event.target.value)}
            placeholder="Nome do autor"
            autoComplete="off"
          />
        </Field>
        <Field label="ISBN" error={errors.isbn} hint="10 ou 13 dígitos">
          <TextInput
            value={values.isbn}
            onChange={(event) => set("isbn", event.target.value)}
            placeholder="978..."
            inputMode="numeric"
            autoComplete="off"
          />
        </Field>
        <Field label="Editora" error={errors.publisher}>
          <TextInput
            value={values.publisher}
            onChange={(event) => set("publisher", event.target.value)}
            placeholder="Nome da editora"
            autoComplete="off"
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Quantidade" error={errors.quantity}>
            <TextInput
              value={values.quantity}
              onChange={(event) => set("quantity", event.target.value)}
              placeholder="0"
              inputMode="numeric"
            />
          </Field>
          <Field label="Categoria" error={errors.category}>
            <SelectInput value={values.category} onChange={(event) => set("category", event.target.value)}>
              <option value="">Selecione</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </SelectInput>
          </Field>
        </div>
        {message ? (
          <p role="status" className="text-sm text-ok">
            {message}
          </p>
        ) : null}
        <PrimaryButton type="submit" className="w-full">
          Cadastrar livro
        </PrimaryButton>
      </form>
    </Panel>
  );
}

export function BookCatalog({
  books,
  title = "Catálogo",
  action,
}: {
  books: Book[];
  title?: string;
  action?: ReactNode;
}) {
  const { loans } = useEdu();

  return (
    <section>
      <SectionTitle title={title} action={action} />
      {books.length === 0 ? (
        <EmptyState title="Nenhum livro por aqui" detail="Ajuste a busca ou cadastre um título novo." />
      ) : (
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {books.map((book) => {
            const available = availableCopies(book, loans);
            return (
              <li key={book.id}>
                <article className="flex h-full gap-4 rounded-panel border border-line bg-surface p-4 shadow-card">
                  <div className="w-20 shrink-0">
                    <BookCover book={book} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-2 font-medium tracking-tight text-ink">{book.title}</h3>
                    </div>
                    <p className="mt-1 truncate text-sm text-muted">{book.author}</p>
                    <p className="truncate text-sm text-faint">{book.publisher}</p>
                    <p className="mt-2 font-mono text-xs tracking-wide text-faint">{formatIsbn(book.isbn)}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-sm tabular-nums text-ink">
                        {available} de {book.quantity}
                      </span>
                      <span className="rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-muted">
                        {book.category}
                      </span>
                      <StockBadge available={available} />
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export function useVisibleBooks() {
  const { books, query } = useEdu();
  return books.filter((book) =>
    matchesQuery(`${book.title} ${book.author} ${book.publisher} ${book.isbn} ${book.category}`, query),
  );
}
