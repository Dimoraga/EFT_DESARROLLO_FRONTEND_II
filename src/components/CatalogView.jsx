import { useState } from 'react';
import { fetchBooksByGenre, fetchGenres } from '../api/graphql.js';
import { useAsync } from '../hooks/useAsync.js';
import BookCard from './BookCard.jsx';
import { Empty, ErrorMessage, Loading } from './Feedback.jsx';

function Books({ genre }) {
  const { data, error, loading } = useAsync(() => fetchBooksByGenre(genre), [genre]);
  if (loading) return <Loading label="Cargando libros…" />;
  if (error) return <ErrorMessage error={error} />;
  if (!data.length) return <Empty>No hay libros en este género.</Empty>;
  return (
    <>
      <p className="mb-4 text-sm text-slate-500">Mostrando {data.length} libros (máx. 10 por género)</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((b) => <BookCard key={b.id} book={b} />)}
      </div>
    </>
  );
}

export default function CatalogView() {
  const { data: genres, error, loading } = useAsync(fetchGenres, []);
  const [selected, setSelected] = useState(null);

  if (loading) return <Loading label="Cargando géneros…" />;
  if (error) return <ErrorMessage error={error} />;
  const genre = selected ?? genres[0];
  return (
    <section aria-labelledby="catalog-title">
      <h2 id="catalog-title" className="font-display text-2xl font-bold">Catálogo por género</h2>
      <div className="my-5 flex flex-wrap gap-2" role="group" aria-label="Géneros">
        {genres.map((g) => (
          <button
            key={g}
            onClick={() => setSelected(g)}
            aria-pressed={g === genre}
            className={`rounded-full px-4 py-2 text-sm font-medium ring-1 transition ${
              g === genre ? 'bg-brand-600 text-white ring-brand-600' : 'bg-white text-slate-600 ring-slate-200 hover:ring-brand-500'
            }`}
          >
            {g}
          </button>
        ))}
      </div>
      <Books genre={genre} />
    </section>
  );
}
