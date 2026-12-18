/** @jest-environment node */
import request from 'supertest';
import { createApp } from '../server/app.js';
import { books, loans, genres, booksByGenre } from '../server/data.js';

const app = createApp();
const gqlQuery = (query) => request(app).post('/graphql').send({ query });

describe('datos mock', () => {
  it('nunca hay más copias prestadas que totales', () => {
    books.forEach((b) => {
      const out = loans.filter((l) => l.bookId === b.id && !l.returnDate).length;
      expect(out).toBeLessThanOrEqual(b.totalCopies);
    });
  });
  it('limita a 10 libros por género', () => {
    expect(books.filter((b) => b.genre === 'Novela').length).toBeGreaterThan(10);
    genres().forEach((g) => expect(booksByGenre(g, 50).length).toBeLessThanOrEqual(10));
  });
});

describe('REST', () => {
  it('GET /api/users', async () => {
    const res = await request(app).get('/api/users');
    expect(res.status).toBe(200);
    expect(res.body[0]).toHaveProperty('loans');
  });
  it('GET /api/users/:id', async () => {
    const res = await request(app).get('/api/users/1');
    expect(res.body.name).toBeDefined();
    expect(res.body.loans[0].book).toHaveProperty('isbn');
  });
  it('404 para usuario inexistente', async () => {
    expect((await request(app).get('/api/users/999')).status).toBe(404);
  });
});

describe('GraphQL', () => {
  it('genres', async () => {
    const res = await gqlQuery('{ genres }');
    expect(res.body.data.genres).toContain('Novela');
  });
  it('booksByGenre con stock y prestatarios', async () => {
    const res = await gqlQuery('{ booksByGenre(genre:"Novela") { title totalCopies borrowedCopies availableCopies borrowers { user { name } } } }');
    const list = res.body.data.booksByGenre;
    expect(list).toHaveLength(10);
    list.forEach((b) => {
      expect(b.borrowedCopies + b.availableCopies).toBe(b.totalCopies);
      expect(b.borrowers).toHaveLength(b.borrowedCopies);
    });
  });
  it('book por id y null si no existe', async () => {
    expect((await gqlQuery('{ book(id:1){ title } }')).body.data.book.title).toBeTruthy();
    expect((await gqlQuery('{ book(id:9999){ title } }')).body.data.book).toBeNull();
  });
});
