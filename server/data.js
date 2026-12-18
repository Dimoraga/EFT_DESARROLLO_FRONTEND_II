// Datos mock en memoria para la biblioteca "Lectura para todos".
const CATALOG = {
  Novela: [
    ['Cien años de soledad', 'Gabriel García Márquez'], ['La casa de los espíritus', 'Isabel Allende'],
    ['Pedro Páramo', 'Juan Rulfo'], ['Rayuela', 'Julio Cortázar'], ['La sombra del viento', 'Carlos Ruiz Zafón'],
    ['El túnel', 'Ernesto Sabato'], ['Los detectives salvajes', 'Roberto Bolaño'], ['Ficciones', 'Jorge Luis Borges'],
    ['Aura', 'Carlos Fuentes'], ['La ciudad y los perros', 'Mario Vargas Llosa'], ['Santa Evita', 'Tomás Eloy Martínez'],
    ['Eva Luna', 'Isabel Allende'],
  ],
  'Ciencia ficción': [
    ['Fundación', 'Isaac Asimov'], ['Dune', 'Frank Herbert'], ['Neuromante', 'William Gibson'],
    ['1984', 'George Orwell'], ['Fahrenheit 451', 'Ray Bradbury'], ['La mano izquierda de la oscuridad', 'Ursula K. Le Guin'],
    ['Solaris', 'Stanisław Lem'], ['Yo, robot', 'Isaac Asimov'],
  ],
  Fantasía: [
    ['El hobbit', 'J. R. R. Tolkien'], ['El nombre del viento', 'Patrick Rothfuss'], ['Un mago de Terramar', 'Ursula K. Le Guin'],
    ['Mistborn', 'Brandon Sanderson'], ['Juego de tronos', 'George R. R. Martin'], ['American Gods', 'Neil Gaiman'],
  ],
  Misterio: [
    ['Asesinato en el Orient Express', 'Agatha Christie'], ['El sabueso de los Baskerville', 'Arthur Conan Doyle'],
    ['El nombre de la rosa', 'Umberto Eco'], ['Los hombres que no amaban a las mujeres', 'Stieg Larsson'],
    ['Y no quedó ninguno', 'Agatha Christie'], ['La chica del tren', 'Paula Hawkins'], ['Rebeca', 'Daphne du Maurier'],
  ],
  Historia: [
    ['Sapiens', 'Yuval Noah Harari'], ['Armas, gérmenes y acero', 'Jared Diamond'], ['Las venas abiertas de América Latina', 'Eduardo Galeano'],
    ['SPQR', 'Mary Beard'], ['Historia de Chile', 'Sergio Villalobos'], ['La Guerra Fría', 'John Lewis Gaddis'],
  ],
  Poesía: [
    ['Veinte poemas de amor y una canción desesperada', 'Pablo Neruda'], ['Desolación', 'Gabriela Mistral'],
    ['Altazor', 'Vicente Huidobro'], ['Poemas', 'Alejandra Pizarnik'], ['Residencia en la tierra', 'Pablo Neruda'],
  ],
};

const USER_NAMES = [
  ['Camila Rojas', 'camila.rojas@correo.cl'], ['Matías Fuentes', 'matias.fuentes@correo.cl'],
  ['Valentina Soto', 'valentina.soto@correo.cl'], ['Sebastián Araya', 'sebastian.araya@correo.cl'],
  ['Javiera Muñoz', 'javiera.munoz@correo.cl'], ['Diego Herrera', 'diego.herrera@correo.cl'],
  ['Francisca Lagos', 'francisca.lagos@correo.cl'], ['Tomás Vergara', 'tomas.vergara@correo.cl'],
];

const iso = (base, days) => {
  const d = new Date(base + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

export const users = USER_NAMES.map(([name, email], i) => ({ id: i + 1, name, email }));

export const books = [];
Object.entries(CATALOG).forEach(([genre, list]) => {
  list.forEach(([title, author]) => {
    const id = books.length + 1;
    books.push({
      id, title, author, genre,
      isbn: `978-956-${String(1000 + id * 37).slice(0, 4)}-${String(10 + id).padStart(2, '0')}-${id % 10}`,
      totalCopies: 2 + (id % 4),
    });
  });
});

export const loans = [];
books.forEach((book) => {
  const active = book.id % 3; // 0..2 copias prestadas (siempre <= totalCopies)
  for (let k = 0; k < active; k++) {
    const loanDate = iso('2026-11-01', (book.id * 3 + k * 7) % 45);
    loans.push({ id: loans.length + 1, userId: ((book.id + k * 3) % users.length) + 1, bookId: book.id, loanDate, dueDate: iso(loanDate, 21), returnDate: null });
  }
  if (book.id % 2 === 0) { // historial de devoluciones
    const loanDate = iso('2026-09-01', book.id % 30);
    loans.push({ id: loans.length + 1, userId: ((book.id + 1) % users.length) + 1, bookId: book.id, loanDate, dueDate: iso(loanDate, 21), returnDate: iso(loanDate, 12 + (book.id % 6)) });
  }
});

export const genres = () => Object.keys(CATALOG);
export const bookById = (id) => books.find((b) => b.id === Number(id));
export const userById = (id) => users.find((u) => u.id === Number(id));

export const loansOfUser = (userId) =>
  loans.filter((l) => l.userId === Number(userId)).map((l) => {
    const { id, title, author, isbn } = bookById(l.bookId);
    return { ...l, book: { id, title, author, isbn } };
  });

export const usersWithLoans = () => users.map((u) => ({ ...u, loans: loansOfUser(u.id) }));

export const withStock = (book) => {
  const current = loans.filter((l) => l.bookId === book.id && !l.returnDate);
  return {
    ...book,
    borrowedCopies: current.length,
    availableCopies: book.totalCopies - current.length,
    borrowers: current.map((l) => ({ loanDate: l.loanDate, dueDate: l.dueDate, user: userById(l.userId) })),
  };
};

export const MAX_BOOKS_PER_GENRE = 10;
export const booksByGenre = (genre, limit = MAX_BOOKS_PER_GENRE) =>
  books.filter((b) => b.genre === genre).slice(0, Math.min(limit, MAX_BOOKS_PER_GENRE)).map(withStock);
