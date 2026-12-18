const VALUES = [
  { icon: '📖', title: 'Fomentamos la lectura', text: 'Acercamos libros de todos los géneros a niños, jóvenes y adultos, sin barreras de acceso.' },
  { icon: '🎭', title: 'Impulsamos la cultura', text: 'Somos un espacio vivo para conversatorios, talleres y actividades que enriquecen al barrio.' },
  { icon: '🤝', title: 'Promovemos el encuentro', text: 'Creemos que leer también es compartir: unimos a vecinas y vecinos en torno a las historias.' },
];

export default function AboutView() {
  return (
    <section aria-labelledby="about-title">
      <h2 id="about-title" className="font-display text-2xl font-bold">Quiénes somos</h2>
      <p className="mt-3 max-w-3xl text-lg text-slate-600">
        <strong className="text-brand-700">Lectura para todos</strong> es una biblioteca enfocada en la comunidad.
        Nacimos para ser un elemento positivo para el sector, fomentando la lectura, la cultura y el encuentro entre las personas.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {VALUES.map((v) => (
          <article key={v.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl" aria-hidden="true">{v.icon}</span>
            <h3 className="mt-4 font-display text-lg font-bold">{v.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{v.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
