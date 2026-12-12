# Assignment 1

**Topic:** Pure Node.js HTTP server built with core modules (`http`, `fs`, `path`) without Express, serving HTML views and a shared stylesheet on port `3000`.

## Group members

Group **IT-2513** 

1. **Arlan Narushev** (`https://github.com/EEw33`) — Group IT-2513 (Part 1: HTTP server logic, routing `/`, `/about`, `/contact`, `/style.css`, status codes `200`, `404`, `405`, `500`, and request logging)
2. **Isatay Makhambetuly** (`https://github.com/SaitamaIsCoding`) — Group IT-2513 (Part 2: HTML pages in `views/`, consistent navigation menu, and stylesheet links)
3. **Emir Bakizhanov** (`https://github.com/emirbakizhanov-byte`) — Group IT-2513 (Part 3: shared CSS styles in `public/style.css`, Postman route verification, `README.md`, `.zip` packaging without `node_modules`, and LMS submission)

## Project description

Assignment 1 is the first stage of a web application for browsing electronics and managing orders, built as a foundation for the course project.

Instead of using external web frameworks such as Express, the backend relies directly on Node.js built-in modules:
* `http` — creates the server, reads request methods and URLs, sets response headers (`Content-Type`, `Allow`), and returns HTTP status codes.
* `fs` — reads HTML templates from `views/` and the CSS stylesheet from `public/style.css`.
* `path` — safely resolves cross-platform file paths using `path.join(__dirname, ...)`.

## Project structure

```text
.
├── public/
│   └── style.css       # Shared stylesheet for all pages
├── views/
│   ├── 404.html        # Custom Not Found page
│   ├── about.html      # Project and team overview page
│   ├── contact.html    # Team GitHub profiles page
│   └── index.html      # Home page
├── package.json        # Project metadata and start script
├── README.md           # Project documentation
└── server.js           # Pure Node.js HTTP server and router
