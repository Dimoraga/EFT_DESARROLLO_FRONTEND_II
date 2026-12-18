import { formatDate, initials } from '../utils.js';

export default function BookCard({ book }) {
  const pct = Math.round((book.borrowedCopies / book.totalCopies) * 100);
  return (
    <article className="flex flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md" data-testid="book-card">
      <h3 className="font-display text-lg font-bold leading-snug">{book.title}</h3>
      <p className="text-sm text-slate-600">{book.author}</p>
      <p className="mt-1 font-mono text-xs text-slate-400">ISBN {book.isbn}</p>

      <div className="mt-4">
        <div className="h-2 overflow-hidden rounded-full bg-emerald-100" aria-hidden="true">
          <div className="h-full rounded-full bg-amber-400" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-xs font-medium">
          <span className="text-amber-700">Prestadas: {book.borrowedCopies}</span>
          <span className={book.availableCopies ? 'text-emerald-700' : 'text-rose-700'}>
            Disponibles: {book.availableCopies}
          </span>
        </div>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-3">
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Prestado a</h4>
        {book.borrowers.length === 0 ? (
          <p className="text-sm text-slate-400">Todas las copias están en estantería.</p>
        ) : (
          <ul className="space-y-2">
            {book.borrowers.map((b) => (
              <li key={b.user.id} className="flex items-center gap-2 text-sm">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
                  {initials(b.user.name)}
                </span>
                <span className="flex-1">{b.user.name}</span>
                <span className="text-xs text-slate-400">hasta {formatDate(b.dueDate)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
