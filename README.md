# Assignment — Electronics & Orders Web App (Express)

## Team & Contributions (Group IT-2513)
1. Isatay Makhambetuly (https://github.com/SaitamaIsCoding) — Student 1: App foundation and middleware (app.js setup only, package.json, middleware/logger.js logging method + URL, express.static(), express.urlencoded({ extended: true }), public/style.css, views/index.html, views/404.html, GET / route and controller, final app.use() 404 handler).
2. Arlan Narushev (https://github.com/EEw33) — Student 2: Contact form (views/contact.html with name, email, message, submit button; GET /contact and POST /contact routes and controller; server-side validation returning 400 on empty fields; appending to data/messages.json without losing previous messages; handling empty or missing file).
3. Emir Bakizhanov (https://github.com/emirbakizhanov-byte) — Student 3: Search, Item, About & documentation (GET /search with req.query.q -> 400 if missing, GET /item/:id with req.params.id, GET /about and views/about.html, README.md, Postman testing, and packaging final .zip without node_modules).

## Project Description
Web application for browsing electronics and managing orders, built with Node.js and Express, including middleware logging, static assets, contact form validation with JSON persistence, search/item routes, an About page, and Postman verification. This assignment extends the foundation of the project while preserving its file-based architecture and modules: Express app setup (app.js) handles middleware, routes, status codes, and the final 404 handler; fs reads/writes HTML views, stylesheets, and persisted messages (data/messages.json); path safely resolves cross-platform file paths using path.join(__dirname, ...).
```text
.
├── app.js                     # Main Express entry point
├── server.js                  # Legacy Assignment 1 native Node.js server (reference)
├── package.json
├── README.md
├── controllers/
│   ├── contactController.js   # Contact form validation & JSON persistence
│   └── pagesController.js     # Home, About, Search, Item, and 404 handlers
├── data/
│   ├── items.json             # Product catalog data for /search and /item/:id
│   └── messages.json          # Stored contact form submissions
├── middleware/
│   └── logger.js              # Request logging middleware
├── public/
│   └── style.css              # Shared stylesheet
├── routes/
│   ├── contact.js             # Contact routes
│   └── pages.js               # Page, search, and item routes
└── views/
    ├── 404.html
    ├── about.html
    ├── contact.html
    └── index.html
```
