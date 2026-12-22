# Ayraç Bookstore (Web Design and Programming Final Project)

An e-commerce web application for selling books. Users search for books, add them to a cart,
place orders and ask questions about books; the admin adds books, updates stock and answers questions.

**Distinctive features:** **book recommendations** based on purchase history and the reading list,
a **reading list** (Want to read / Reading / Read) and **similar books** on the book page.

The user interface is in Turkish.

## Technologies
- **Frontend:** React (Vite) + Material UI + React Router + axios (`SourceCode/frontend`)
- **Backend:** Java 21 + Spring Boot 3 + Spring Security + Spring Data JPA (`SourceCode/backend`)
- **Database:** PostgreSQL, database name `ecommdb` (backup: `SourceCode/database`)
- **Authentication:** Firebase Authentication (the backend verifies the token; USER / ADMIN roles)

## Features
| Feature | Where |
|---|---|
| Layered backend: Controller, Service, Repository, Entity, DTO, Security, Exception | `backend/src/main/java/com/ecommerce/store` |
| User / admin security (Firebase) | `security/`, `/login`, `/register` |
| Purchase history (with dates) | `/orders` |
| Asking questions about books, admin answers | Book detail page, Admin Panel > Questions |
| Admin panel: add book, update stock, answer questions | `/admin` |
| Recommendations + reading list | Home page "Recommended for you", `/reading-list` |

## Running
1. PostgreSQL must have an `ecommdb` database and a `postgres`/`postgres` user
   (to restore from the backup: `pg_restore -U postgres -h localhost -d ecommdb SourceCode/database/ecommdb_backup.dump`).
2. The Firebase service account file must be at
   `SourceCode/backend/src/main/resources/firebase-service-account.json`.
   **This file is secret and is not uploaded to GitHub.** Without it the backend still starts,
   but requests that need sign-in are rejected.
3. Backend:
   ```
   cd SourceCode/backend
   ./mvnw spring-boot:run
   ```
4. Frontend (in a separate terminal):
   ```
   cd SourceCode/frontend
   npm install
   npm run dev
   ```
5. Open http://localhost:5173 in the browser. A user who signs in as `admin@ayrac.com` becomes admin
   (`application.properties` > `app.admin-emails`).

## Report
The project report is submitted separately through ALMS and is not included in this repository.
