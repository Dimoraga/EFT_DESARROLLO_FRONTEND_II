import express from 'express';
import cors from 'cors';
import { createHandler } from 'graphql-http/lib/use/express';
import { schema, rootValue } from './schema.js';
import { usersWithLoans, userById, loansOfUser } from './data.js';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // REST
  app.get('/api/users', (_req, res) => res.json(usersWithLoans()));
  app.get('/api/users/:id', (req, res) => {
    const user = userById(req.params.id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ ...user, loans: loansOfUser(user.id) });
  });

  // GraphQL
  app.all('/graphql', createHandler({ schema, rootValue }));
  return app;
}
