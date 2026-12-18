export default function Footer() {
  return (
    <footer className="mt-8 border-t border-brand-100 bg-gradient-to-b from-white to-brand-50">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-sm text-slate-600 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-display text-lg font-bold text-brand-900">Lectura para todos</p>
          <p className="mt-1">Biblioteca comunitaria al servicio del barrio.</p>
        </div>
        <address className="space-y-1 not-italic">
          <p className="font-semibold text-brand-900">Contacto</p>
          <p>📍 Av. Los Robles 1345, Providencia</p>
          <p>📞 <a href="tel:+56222289865" className="hover:text-brand-600">(22) 228 98 65</a></p>
          <p>✉️ <a href="mailto:info@lecturatodos.cl" className="hover:text-brand-600">info@lecturatodos.cl</a></p>
        </address>
        <div>
          <p className="font-semibold text-brand-900">Horario</p>
          <p>Lunes a viernes: 9:00 – 19:00</p>
          <p>Sábados: 10:00 – 14:00</p>
        </div>
      </div>
      <p className="border-t border-brand-100 py-4 text-center text-xs text-slate-400">© 2026 Lectura para todos · Biblioteca comunitaria</p>
    </footer>
  );
}
