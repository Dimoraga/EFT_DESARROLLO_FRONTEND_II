import { buildSchema } from 'graphql';
import { genres, booksByGenre, bookById, withStock, MAX_BOOKS_PER_GENRE } from './data.js';

export const schema = buildSchema(`
  type User { id: Int!  name: String!  email: String! }
  type Borrower { user: User!  loanDate: String!  dueDate: String! }
  type Book {
    id: Int!  title: String!  author: String!  isbn: String!  genre: String!
    totalCopies: Int!  borrowedCopies: Int!  availableCopies: Int!
    borrowers: [Borrower!]!
  }
  type Query {
    genres: [String!]!
    booksByGenre(genre: String!, limit: Int): [Book!]!
    book(id: Int!): Book
  }
`);

export const rootValue = {
  genres: () => genres(),
  booksByGenre: ({ genre, limit }) => booksByGenre(genre, limit ?? MAX_BOOKS_PER_GENRE),
  book: ({ id }) => { const b = bookById(id); return b ? withStock(b) : null; },
};
