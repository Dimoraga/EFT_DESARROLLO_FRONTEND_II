export function Logo() {
  return (
    <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#3b52d4" />
      <path d="M8 12c4-2 8-2 12 1v15c-4-3-8-3-12-1V12zm24 0c-4-2-8-2-12 1v15c4-3 8-3 12-1V12z" fill="#fff" />
    </svg>
  );
}

export const TABS = [
  { id: 'prestamos', label: 'Préstamos' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'nosotros', label: 'Quiénes somos' },
];

export default function Header({ tab, onTab }) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-brand-100 via-sky-50 to-slate-50">
      {/* Ilustración de estanterías: sutil y decorativa */}
      <div
        aria-hidden="true"
        data-testid="header-bg"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/biblioteca-bg.svg')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-white/40" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-8 sm:px-6">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="font-display text-xl font-bold tracking-tight text-brand-900">Lectura para todos</span>
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-brand-900 sm:text-4xl">Tu biblioteca, siempre a mano</h1>
          <p className="mt-2 max-w-xl text-slate-600">Consulta quién tiene cada libro y encuentra tu próxima lectura por género.</p>
        </div>
        <nav className="flex flex-wrap gap-1" role="tablist" aria-label="Secciones">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => onTab(t.id)}
              className={`rounded-t-xl px-5 py-2.5 text-sm font-semibold transition ${
                tab === t.id ? 'bg-slate-50 text-brand-700' : 'text-brand-700/80 hover:bg-white/60'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
