# Lectura para todos — Biblioteca

SPA en React + Tailwind que lista usuarios/préstamos (REST) y libros por género (GraphQL), contra un backend mock en Express.

## Uso
```
npm install
npm run dev        # API mock (:4000) + frontend (:5173)
npm test           # Jest + RTL con cobertura (umbral 70%)
npm run e2e        # Cypress headless con cobertura (instrumentada con istanbul)
npm run e2e:report # resumen de cobertura E2E
npm run cy:open    # Cypress interactivo
```

## API mock
- REST: `GET /api/users`, `GET /api/users/:id`
- GraphQL `/graphql`: `genres`, `booksByGenre(genre, limit)` (máx. 10), `book(id)`

## Resultados
- Unitarias: 30 tests, cobertura ≈100 %
- E2E: 7 tests, cobertura ≈97 % statements / 82 % branches
