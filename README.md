# Lectura para todos — Biblioteca comunitaria

Aplicación web para consultar la información de la biblioteca "Lectura para todos". Es **solo de lectura** (no hay login ni creación, edición o eliminación de datos).

## ¿Qué permite hacer?

La página tiene tres secciones (pestañas):

| Sección | Qué muestra | Cómo obtiene los datos |
|---|---|---|
| **Préstamos** | Usuarios y los libros que han pedido prestados (título, autor, ISBN, fecha de préstamo y devolución, estado). Tiene buscador por nombre. | REST |
| **Catálogo** | Libros filtrables por género (máximo 10 por género), con copias prestadas y disponibles, y a qué usuarios están prestadas. | GraphQL |
| **Quiénes somos** | Misión de la biblioteca: comunidad, lectura, cultura y encuentro entre las personas. | — |

Además incluye un footer con dirección, teléfono y correo (ficticios).

## Tecnologías

- **Frontend:** React 19, Tailwind CSS 3, Vite
- **Backend (mock, datos en memoria):** Node.js + Express, con REST y GraphQL
- **Pruebas unitarias:** Jest + React Testing Library
- **Pruebas end-to-end (E2E):** Cypress

## Requisitos previos

- [Node.js](https://nodejs.org) **22 o superior** (requerido por Cypress y Vite; probado con Node 22.18). Incluye `npm`.
- Los puertos **4000** (API) y **5173** (web) deben estar libres.

## Cómo ejecutarlo

1. Abre una terminal en la carpeta del proyecto.
2. Instala las dependencias (solo la primera vez; puede tardar unos minutos porque Cypress descarga su binario):
   ```bash
   npm install
   ```
3. Inicia la aplicación (levanta la API mock y el frontend a la vez):
   ```bash
   npm run dev
   ```
4. Abre **http://localhost:5173** en el navegador.

Para detenerla, presiona `Ctrl + C` en la terminal.

## Cómo ejecutar las pruebas

| Comando | Qué hace |
|---|---|
| `npm test` | Pruebas unitarias con informe de cobertura en la terminal. Falla si la cobertura baja del 70 %. |
| `npm run e2e` | Pruebas E2E con Cypress en modo automático (sin ventana). Levanta solo la API y la web, así que **no necesitas ejecutar `npm run dev` antes** (de hecho, detenla primero para no ocupar los puertos). |
| `npm run e2e:report` | Muestra el porcentaje de cobertura E2E (ejecútalo después de `npm run e2e`). |
| `npm run cy:open` | Abre Cypress con interfaz gráfica para ver las pruebas paso a paso. |

El informe HTML de las pruebas unitarias queda en `coverage/lcov-report/index.html`.

### Resultados actuales

| Tipo | Pruebas | Cobertura | Meta |
|---|---|---|---|
| Unitarias (Jest + RTL) | 32 | ≈100 % | > 70 % |
| E2E (Cypress) | 9 | ≈97 % sentencias, ≈82 % ramas | > 50 % |

## API mock

Con la aplicación en marcha, la API responde en `http://localhost:4000` (el frontend la consulta a través del proxy de Vite).

- **REST**
  - `GET /api/users` — todos los usuarios, con sus préstamos.
  - `GET /api/users/:id` — un usuario (responde 404 si no existe).
- **GraphQL** (`POST /graphql`)
  - `genres` — lista de géneros.
  - `booksByGenre(genre, limit)` — libros de un género (máximo 10) con copias prestadas/disponibles y prestatarios.
  - `book(id)` — un libro por id.

  Ejemplo:
  ```graphql
  { booksByGenre(genre: "Novela") { title author isbn borrowedCopies availableCopies } }
  ```

Los datos (libros, usuarios, préstamos) son **inventados** y se reinician cada vez que se reinicia la API.

## Estructura del proyecto

```
src/
  api/          Clientes REST (rest.js) y GraphQL (graphql.js)
  components/   Header, vistas (Préstamos, Catálogo, Quiénes somos), BookCard, Footer
  hooks/        useAsync: manejo de carga y errores
server/         API mock (datos, esquema GraphQL, rutas REST)
tests/          Pruebas unitarias (Jest + React Testing Library)
cypress/e2e/    Pruebas end-to-end
public/         Imagen de fondo (ilustración vectorial propia, sin personas)
```

## Solución de problemas

- **"Found another Vite dev process" o puerto ocupado:** ya hay una instancia corriendo. Ciérrala (o libera los puertos 4000 y 5173) y vuelve a intentar.
- **Error de dependencias al instalar (`ERESOLVE`):** el proyecto incluye un archivo `.npmrc` que lo evita; asegúrate de ejecutar `npm install` desde la carpeta del proyecto.
- **La página muestra "No pudimos cargar la información":** la API no está corriendo. Usa `npm run dev` (no `npm run web` solo).
