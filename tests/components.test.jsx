import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App.jsx';
import BookCard from '../src/components/BookCard.jsx';
import { Badge } from '../src/components/Feedback.jsx';
import { booksFixture, usersFixture } from './fixtures.js';

// Backend mock: enruta REST y GraphQL según la URL.
function mockBackend({ failRest = false, genres = ['Ciencia ficción', 'Novela'], books = booksFixture } = {}) {
  global.fetch = jest.fn(async (url, opts) => {
    if (url === '/api/users') return failRest ? { ok: false, status: 500 } : { ok: true, json: async () => usersFixture };
    const { query, variables } = JSON.parse(opts.body);
    if (query.includes('genres')) return { ok: true, json: async () => ({ data: { genres } }) };
    return { ok: true, json: async () => ({ data: { booksByGenre: variables.genre === 'Novela' ? [] : books } }) };
  });
}

describe('Vista de préstamos', () => {
  it('lista usuarios y muestra detalles al expandir', async () => {
    mockBackend();
    render(<App />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('1 préstamo vigente')).toBeInTheDocument();
    await userEvent.click(screen.getByText('Camila Rojas'));
    expect(screen.getByText('Dune')).toBeInTheDocument();
    expect(screen.getByText('978-1')).toBeInTheDocument();
    expect(screen.getByText('vencido')).toBeInTheDocument();
    expect(screen.getByText('devuelto')).toBeInTheDocument();
    await userEvent.click(screen.getByText('Camila Rojas'));
    expect(screen.queryByText('Dune')).not.toBeInTheDocument();
  });

  it('indica usuario sin préstamos', async () => {
    mockBackend();
    render(<App />);
    await userEvent.click(await screen.findByText('Matías Fuentes'));
    expect(screen.getByText(/no registra préstamos/i)).toBeInTheDocument();
  });

  it('filtra por nombre', async () => {
    mockBackend();
    render(<App />);
    await screen.findByText('Camila Rojas');
    await userEvent.type(screen.getByLabelText('Buscar usuario'), 'zzz');
    expect(screen.getByText('No se encontraron usuarios.')).toBeInTheDocument();
  });

  it('muestra error si el REST falla', async () => {
    mockBackend({ failRest: true });
    render(<App />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Error REST 500');
  });
});

describe('Catálogo', () => {
  it('muestra libros del primer género, stock y prestatarios', async () => {
    mockBackend();
    render(<App />);
    await userEvent.click(screen.getByRole('tab', { name: 'Catálogo' }));
    expect(await screen.findByText('Neuromante')).toBeInTheDocument();
    expect(screen.getAllByTestId('book-card')).toHaveLength(2);
    expect(screen.getByText('Prestadas: 1')).toBeInTheDocument();
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText(/todas las copias están en estantería/i)).toBeInTheDocument();
  });

  it('cambia de género y maneja género vacío', async () => {
    mockBackend();
    render(<App />);
    await userEvent.click(screen.getByRole('tab', { name: 'Catálogo' }));
    await screen.findByText('Neuromante');
    await userEvent.click(screen.getByRole('button', { name: 'Novela' }));
    expect(await screen.findByText('No hay libros en este género.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Novela' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('muestra error si GraphQL falla', async () => {
    global.fetch = jest.fn(async (url) => (url === '/api/users'
      ? { ok: true, json: async () => usersFixture }
      : { ok: false, status: 500 }));
    render(<App />);
    await userEvent.click(screen.getByRole('tab', { name: 'Catálogo' }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Error GraphQL 500'));
  });

  it('muestra error al cargar libros', async () => {
    global.fetch = jest.fn(async (url, opts) => {
      if (url === '/api/users') return { ok: true, json: async () => usersFixture };
      return JSON.parse(opts.body).query.includes('genres')
        ? { ok: true, json: async () => ({ data: { genres: ['Novela'] } }) }
        : { ok: false, status: 503 };
    });
    render(<App />);
    await userEvent.click(screen.getByRole('tab', { name: 'Catálogo' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Error GraphQL 503');
  });
});

describe('Componentes sueltos', () => {
  it('BookCard sin copias disponibles', () => {
    render(<BookCard book={{ ...booksFixture[0], availableCopies: 0, borrowedCopies: 3 }} />);
    expect(screen.getByText('Disponibles: 0')).toHaveClass('text-rose-700');
  });
  it('Badge renderiza estado', () => {
    render(<Badge status="vigente" />);
    expect(screen.getByText('vigente')).toBeInTheDocument();
  });
});

describe('Quiénes somos y footer', () => {
  it('muestra la misión de la biblioteca', async () => {
    mockBackend();
    render(<App />);
    await userEvent.click(screen.getByRole('tab', { name: 'Quiénes somos' }));
    expect(screen.getByRole('heading', { name: 'Quiénes somos' })).toBeInTheDocument();
    expect(screen.getByText(/fomentando la lectura, la cultura y el encuentro/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });
  it('el footer muestra dirección, teléfono y correo', async () => {
    mockBackend();
    render(<App />);
    expect(screen.getByText(/Av\. Los Robles 1345, Providencia/)).toBeInTheDocument();
    expect(screen.getByText('(22) 228 98 65')).toHaveAttribute('href', 'tel:+56222289865');
    expect(screen.getByText('info@lecturatodos.cl')).toHaveAttribute('href', 'mailto:info@lecturatodos.cl');
    await screen.findByText('Camila Rojas');
  });
});
