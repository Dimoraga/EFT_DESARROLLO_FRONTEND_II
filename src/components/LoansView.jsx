import { useMemo, useState } from 'react';
import { fetchUsers } from '../api/rest.js';
import { useAsync } from '../hooks/useAsync.js';
import { formatDate, initials, loanStatus } from '../utils.js';
import { Badge, Empty, ErrorMessage, Loading } from './Feedback.jsx';

function UserCard({ user }) {
  const [open, setOpen] = useState(false);
  const active = user.loans.filter((l) => !l.returnDate).length;
  return (
    <article className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200" data-testid="user-card">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center gap-4 p-5 text-left"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-700">
          {initials(user.name)}
        </span>
        <span className="flex-1">
          <span className="block font-semibold">{user.name}</span>
          <span className="block text-sm text-slate-500">{user.email}</span>
        </span>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          {active} {active === 1 ? 'préstamo vigente' : 'préstamos vigentes'}
        </span>
        <span className={`text-slate-400 transition ${open ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="overflow-x-auto border-t border-slate-100 px-5 pb-5">
          {user.loans.length === 0 ? (
            <Empty>Este usuario no registra préstamos.</Empty>
          ) : (
            <table className="mt-3 w-full min-w-[640px] text-sm">
              <thead className="text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="py-2">Libro</th><th>Autor</th><th>ISBN</th><th>Préstamo</th><th>Devolución</th><th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {user.loans.map((l) => (
                  <tr key={l.id} className="border-t border-slate-100">
                    <td className="py-2.5 font-medium">{l.book.title}</td>
                    <td>{l.book.author}</td>
                    <td className="font-mono text-xs">{l.book.isbn}</td>
                    <td>{formatDate(l.loanDate)}</td>
                    <td>{l.returnDate ? formatDate(l.returnDate) : `Vence ${formatDate(l.dueDate)}`}</td>
                    <td><Badge status={loanStatus(l)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </article>
  );
}

export default function LoansView() {
  const { data, error, loading } = useAsync(fetchUsers, []);
  const [query, setQuery] = useState('');
  const users = useMemo(
    () => (data || []).filter((u) => u.name.toLowerCase().includes(query.trim().toLowerCase())),
    [data, query],
  );

  if (loading) return <Loading label="Cargando usuarios…" />;
  if (error) return <ErrorMessage error={error} />;
  return (
    <section aria-labelledby="loans-title">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="loans-title" className="font-display text-2xl font-bold">Usuarios y préstamos</h2>
          <p className="text-slate-500">Toca un usuario para ver sus libros prestados.</p>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar usuario…"
          aria-label="Buscar usuario"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:w-72"
        />
      </div>
      <div className="space-y-3">
        {users.map((u) => <UserCard key={u.id} user={u} />)}
        {users.length === 0 && <Empty>No se encontraron usuarios.</Empty>}
      </div>
    </section>
  );
}
