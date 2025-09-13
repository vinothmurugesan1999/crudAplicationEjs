# Users CRUD (Node + Express + Mongoose + EJS)

A simple full-stack CRUD application to manage a list of users (name and email). The backend is built with Node.js, Express, and Mongoose, while the frontend uses EJS templating to provide a user interface with forms and a results table.

## Features

-   **Create** users via a web form or the API.
-   **Read** a single user by their ID or list all users.
-   **Update** a user's information using a partial `PATCH` request.
-   **Delete** a user by their ID.
-   **Validation:** Ensures required fields are present and that emails are unique.
-   **User Interface:** A simple EJS-based frontend with forms and status messages for all CRUD operations.

## Tech Stack

-   **Backend:** Node.js, Express.js
-   **Database:** MongoDB with Mongoose ODM
-   **Frontend:** EJS (Embedded JavaScript templating)
-   **Development:** Nodemon for live-reloading

## Prerequisites

-   Node.js (v18+ recommended)
-   MongoDB instance running locally or a MongoDB Atlas connection string.

## Quick Start

1.  **Clone the repository**
    ```
    git clone <your-repo-url>
    cd <project-folder>
    ```

2.  **Install dependencies**
    ```
    npm install
    ```

3.  **Set up environment variables**
    Create a `.env` file in the project root and add your configuration:
    ```
    PORT=3000
    MONGODB_URI=mongodb://127.0.0.1:27017/users_crud
    ```

4.  **Add Scripts to `package.json`**
    Ensure your `package.json` has the following scripts and type definition:
    ```
    {
      "type": "module",
      "scripts": {
        "dev": "nodemon server.js",
        "start": "node server.js"
      }
    }
    ```

5.  **Run the application**
    For development with auto-reloading:
    ```
    npm run dev
    ```
    To run in production mode:
    ```
    npm start
    ```

The application will be available at `http://localhost:3000`.

## API Endpoints

The API is mounted under the `/user` prefix.

| Method | Endpoint      | Description                  |
| :----- | :------------ | :--------------------------- |
| `POST` | `/user`       | Creates a new user.          |
| `GET`  | `/user`       | Retrieves all users.         |
| `GET`  | `/user/:id`   | Retrieves a single user by ID. |
| `PATCH`| `/user/:id`   | Updates a user's information.  |
| `DELETE`| `/user/:id`   | Deletes a user by ID.        |

### Example API Usage (with cURL or Postman)

-   **Create a user:**
    ```
    curl -X POST http://localhost:3000/user \
         -H "Content-Type: application/json" \
         -d '{"name":"John Doe","email":"john.doe@example.com"}'
    ```

-   **Update a user's name:**
    ```
    curl -X PATCH http://localhost:3000/user/<user-id> \
         -H "Content-Type: application/json" \
         -d '{"name":"Johnny Doe"}'
    ```

## Key Concepts in the Code

-   **ESM Imports:** The project uses ES Modules (`import`/`export`). Remember to include the `.js` extension in local file imports (e.g., `import User from "../models/userModel.js";`).
-   **Partial Updates:** The `PATCH` route uses `User.findByIdAndUpdate()`, which correctly performs partial updates. It only modifies fields present in the request body. The `{ new: true, runValidators: true }` options ensure the updated document is returned and schema rules are enforced.
-   **Guard Clauses:** The code uses an "early return" pattern (`if (!user) return res.status(404)...`) to handle error cases first. This avoids nested `if/else` blocks and makes the "happy path" logic easier to read.
