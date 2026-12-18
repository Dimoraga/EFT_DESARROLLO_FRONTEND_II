export const usersFixture = [
  { id: 1, name: 'Camila Rojas', email: 'camila@correo.cl', loans: [
    { id: 1, loanDate: '2026-11-01', dueDate: '2026-11-22', returnDate: null, book: { id: 1, title: 'Dune', author: 'Frank Herbert', isbn: '978-1' } },
    { id: 2, loanDate: '2026-09-01', dueDate: '2026-09-22', returnDate: '2026-09-15', book: { id: 2, title: 'Fundación', author: 'Isaac Asimov', isbn: '978-2' } },
  ] },
  { id: 2, name: 'Matías Fuentes', email: 'matias@correo.cl', loans: [] },
];

export const booksFixture = [
  { id: 1, title: 'Dune', author: 'Frank Herbert', isbn: '978-1', genre: 'Ciencia ficción', totalCopies: 3, borrowedCopies: 1, availableCopies: 2,
    borrowers: [{ loanDate: '2026-11-01', dueDate: '2026-11-22', user: { id: 1, name: 'Camila Rojas', email: 'c@c.cl' } }] },
  { id: 2, title: 'Neuromante', author: 'William Gibson', isbn: '978-2', genre: 'Ciencia ficción', totalCopies: 2, borrowedCopies: 0, availableCopies: 2, borrowers: [] },
];
