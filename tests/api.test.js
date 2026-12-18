import { fetchUsers } from '../src/api/rest.js';
import { fetchBooksByGenre, fetchGenres, gql } from '../src/api/graphql.js';

const mockFetch = (body, ok = true, status = 200) =>
  (global.fetch = jest.fn().mockResolvedValue({ ok, status, json: async () => body }));

describe('cliente REST', () => {
  it('retorna usuarios', async () => {
    mockFetch([{ id: 1 }]);
    expect(await fetchUsers()).toEqual([{ id: 1 }]);
    expect(fetch).toHaveBeenCalledWith('/api/users');
  });
  it('lanza error si la respuesta falla', async () => {
    mockFetch({}, false, 500);
    await expect(fetchUsers()).rejects.toThrow('Error REST 500');
  });
});

describe('cliente GraphQL', () => {
  it('obtiene géneros', async () => {
    mockFetch({ data: { genres: ['Novela'] } });
    expect(await fetchGenres()).toEqual(['Novela']);
  });
  it('limita a 10 libros por género', async () => {
    mockFetch({ data: { booksByGenre: Array.from({ length: 15 }, (_, i) => ({ id: i })) } });
    expect(await fetchBooksByGenre('Novela')).toHaveLength(10);
    expect(JSON.parse(fetch.mock.calls[0][1].body).variables).toEqual({ genre: 'Novela' });
  });
  it('lanza error HTTP', async () => {
    mockFetch({}, false, 400);
    await expect(gql('{x}')).rejects.toThrow('Error GraphQL 400');
  });
  it('lanza error de GraphQL', async () => {
    mockFetch({ errors: [{ message: 'boom' }] });
    await expect(gql('{x}')).rejects.toThrow('boom');
  });
});
