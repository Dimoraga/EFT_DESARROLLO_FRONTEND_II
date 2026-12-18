// Cliente GraphQL: géneros y libros con stock.
export async function gql(query, variables = {}) {
  const res = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Error GraphQL ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0].message);
  return json.data;
}

export const fetchGenres = () => gql('{ genres }').then((d) => d.genres);

const BOOKS_QUERY = `
  query Books($genre: String!) {
    booksByGenre(genre: $genre, limit: 10) {
      id title author isbn genre totalCopies borrowedCopies availableCopies
      borrowers { loanDate dueDate user { id name email } }
    }
  }`;

export const fetchBooksByGenre = (genre) =>
  gql(BOOKS_QUERY, { genre }).then((d) => d.booksByGenre.slice(0, 10));
