import { monogram, type Book } from "@/lib/model";

function Motif({ tone }: { tone: Book["tone"] }) {
  if (tone === "azure") {
    return (
      <svg className="cover-motif" viewBox="0 0 80 120" aria-hidden="true">
        <circle cx="66" cy="24" r="20" fill="currentColor" opacity="0.16" />
        <circle cx="16" cy="100" r="26" fill="currentColor" opacity="0.12" />
      </svg>
    );
  }
  if (tone === "navy") {
    return (
      <svg className="cover-motif" viewBox="0 0 80 120" aria-hidden="true">
        <path d="M-4 96 84 18" stroke="currentColor" strokeWidth="10" opacity="0.16" />
      </svg>
    );
  }
  if (tone === "mist") {
    return (
      <svg className="cover-motif" viewBox="0 0 80 120" aria-hidden="true">
        <path d="M8 36h64M8 48h48M8 60h56" stroke="currentColor" strokeWidth="2" opacity="0.28" />
      </svg>
    );
  }
  if (tone === "sea") {
    return (
      <svg className="cover-motif" viewBox="0 0 80 120" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: 3 }).map((__, col) => (
            <circle
              key={`${row}-${col}`}
              cx={18 + col * 22}
              cy={28 + row * 18}
              r="2.2"
              fill="currentColor"
              opacity="0.35"
            />
          )),
        )}
      </svg>
    );
  }
  if (tone === "ink") {
    return (
      <svg className="cover-motif" viewBox="0 0 80 120" aria-hidden="true">
        <path d="M8 86c18-28 46-28 64 0" stroke="currentColor" strokeWidth="8" fill="none" opacity="0.2" />
      </svg>
    );
  }
  return (
    <svg className="cover-motif" viewBox="0 0 80 120" aria-hidden="true">
      <path d="M20 8v104M40 8v104M60 8v104M0 30h80M0 60h80M0 90h80" stroke="currentColor" strokeWidth="1" opacity="0.28" />
    </svg>
  );
}

export function BookCover({ book }: { book: Book }) {
  return (
    <div className="cover" data-tone={book.tone} aria-hidden="true">
      <Motif tone={book.tone} />
      <span className="cover-mono">{monogram(book.title)}</span>
      <span className="cover-imprint">EDU</span>
    </div>
  );
}
