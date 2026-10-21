import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookCatalog, BookForm, useVisibleBooks } from "@/components/books";
import { PageIntro, SearchNote } from "@/components/ui";
import { CATEGORIES } from "@/lib/model";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/livros")({
  head: () => ({ meta: [{ title: "Livros · EduLivros" }] }),
  component: LivrosPage,
});

function LivrosPage() {
  const books = useVisibleBooks();
  const [category, setCategory] = useState<string>("Todas");
  const visible = category === "Todas" ? books : books.filter((book) => book.category === category);

  return (
    <div>
      <PageIntro
        title="Livros"
        lede="Catálogo da rede, com exemplares disponíveis e entrada de títulos novos."
      />
      <SearchNote />
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
        {["Todas", ...CATEGORIES].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={cn(
              "h-11 rounded-full px-4 text-sm font-medium transition-colors duration-150",
              category === item ? "bg-primary text-on-primary" : "border border-line bg-surface text-muted hover:text-ink",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid items-start gap-5 xl:grid-cols-5">
        <div className="min-w-0 xl:col-span-3">
          <BookCatalog books={visible} title={category === "Todas" ? "Todos os títulos" : category} />
        </div>
        <div className="xl:sticky xl:top-24 xl:col-span-2">
          <BookForm />
        </div>
      </div>
    </div>
  );
}
