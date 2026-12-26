# TechStore

Electronics catalog and order system, the base for our final course project. Built with Node.js, Express and PostgreSQL.

- Assignment 1: server on the built-in `http` module (`server.js`, kept for reference)
- Assignment 2: Express, routes and controllers, contact form
- Assignment 3: PostgreSQL, REST API, external API

## Install and run

Requires Node.js 18 or newer and a PostgreSQL database that accepts SSL connections (we use Supabase).

1. Install the packages:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in the values:

   | Variable | Meaning |
   |---|---|
   | `PORT` | Server port, 3000 by default |
   | `DATABASE_URL` | PostgreSQL connection string: `postgresql://user:password@host:port/database` |
   | `EXTERNAL_API_URL` | Optional. Replaces the external API address, used to test the 502 answer |

   `.env` holds the password, so it is in `.gitignore` and must not be committed.

3. Start the server:

   ```bash
   npm start
   ```

The tables are created on startup from `db/schema.sql`, together with two starting categories. The site opens at http://localhost:3000.

## Database

One category has many products. `products.category_id` is a foreign key to `categories.id`, and a category that still has products cannot be deleted.

```mermaid
erDiagram
    categories ||--o{ products : contains
    categories {
        int id PK
        varchar name UK
        text description
    }
    products {
        int id PK
        int category_id FK
        varchar name
        numeric price
        int stock
        timestamp created_at
    }
```

## Routes

### Pages

| Method | Route | Description |
|---|---|---|
| GET | `/` | Home page |
| GET | `/about` | About the team and the project |
| GET | `/contact` | Contact form |
| POST | `/contact` | Validates the form and saves the message to `data/messages.json` |
| GET | `/search?q=mouse` | Searches `data/items.json`, 400 without `q` |
| GET | `/item/:id` | One item from `data/items.json` |

Unknown pages return the HTML 404 page.

### API

| Method | Route | Description | Status codes |
|---|---|---|---|
| GET | `/api/info` | Project and team information | 200 |
| GET | `/api/external` | Exchange rates from an external API | 200, 502 |
| GET | `/api/categories` | All categories | 200, 500 |
| GET | `/api/items` | All products with category names, sorted by id | 200, 500 |
| GET | `/api/items/:id` | One product | 200, 400, 404, 500 |
| POST | `/api/items` | Create a product | 201, 400, 500 |
| PUT | `/api/items/:id` | Update a product | 200, 400, 404, 500 |
| DELETE | `/api/items/:id` | Delete a product | 200, 400, 404, 500 |

Body for POST and PUT (`stock` is optional, 0 by default):

```json
{ "name": "Laptop Pro 15", "price": 999.99, "stock": 10, "category_id": 1 }
```

Errors are returned as `{ "error": "..." }`. Unknown `/api/...` routes return a JSON 404.

## External API

`GET /api/external` requests the current US dollar rates from https://open.er-api.com/v6/latest/USD (no key needed) and returns only the fields we use:

```json
{
  "source": "open.er-api.com",
  "base": "USD",
  "updated_at": "Sat, 26 Dec 2026 00:02:31 +0000",
  "rates": { "KZT": 459.550885, "EUR": 0.934596, "RUB": 82.168783 }
}
```

If the API does not answer within 5 seconds, returns an error or sends unexpected data, our server answers with 502 and `{ "error": "External API is unavailable" }`.

[Rates By Exchange Rate API](https://www.exchangerate-api.com)

## Testing with Postman

Import `postman_collection.json` and run it from top to bottom. It covers every API endpoint and the 400, 404 and 502 errors. The product it creates is deleted at the end of the CRUD folder.

The "Error 502" folder needs a second server with a broken external address (PowerShell):

```powershell
$env:PORT=3001; $env:EXTERNAL_API_URL='http://localhost:1'; npm start
```

## Project structure

```text
.
├── app.js                     # App setup: middleware, routes, start after the database is ready
├── server.js                  # Assignment 1 server (reference)
├── .env.example               # Example settings
├── postman_collection.json    # API requests with tests
├── controllers/
│   ├── apiController.js       # Categories and items CRUD
│   ├── contactController.js   # Contact form
│   ├── infoController.js      # /api/info and /api/external
│   └── pagesController.js     # Pages, search, item, 404
├── data/                      # items.json and messages.json
├── db/
│   ├── index.js               # Connection pool and table creation
│   └── schema.sql             # Tables and starting categories
├── middleware/logger.js       # Logs method and URL
├── public/style.css           # Shared styles
├── routes/                    # api.js, contact.js, pages.js
└── views/                     # HTML pages
```

## Team (group IT-2513)

| Member | Assignment 1 | Assignment 2 | Assignment 3 |
|---|---|---|---|
| [Arlan Narushev](https://github.com/EEw33) | HTTP server | Contact form | `/api/info`, `/api/external`, Postman collection, README |
| [Isatay Makhambetuly](https://github.com/SaitamaIsCoding) | HTML pages | App setup, logger, home and 404 pages | Items and categories API, validation, JSON 404 |
| [Emir Bakizhanov](https://github.com/emirbakizhanov-byte) | CSS, README | Search, item and about pages, README | PostgreSQL connection, schema, table creation |

## Use of AI tools

Claude (Anthropic) was used for Arlan's parts. It wrote code for the Assignment 1 server, the contact form, `/api/info` and `/api/external`, and it prepared and tested the Postman collection and wrote this README.
