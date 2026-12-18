export function Loading({ label = 'Cargando…' }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16 text-slate-500">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      {label}
    </div>
  );
}

export function ErrorMessage({ error }) {
  return (
    <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
      No pudimos cargar la información. {error?.message}
    </div>
  );
}

export function Empty({ children }) {
  return <p className="py-12 text-center text-slate-500">{children}</p>;
}

const STYLES = {
  vigente: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  vencido: 'bg-rose-50 text-rose-700 ring-rose-200',
  devuelto: 'bg-slate-100 text-slate-600 ring-slate-200',
};

export function Badge({ status }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ${STYLES[status]}`}>{status}</span>
  );
}
