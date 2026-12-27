# 🎬 CineSuggest — Movie Discovery Platform

A full-stack movie discovery web application designed to make exploring movies easier and more enjoyable. CineSuggest brings together a curated movie collection, ratings, release information, and individual movie details through a clean, dark-themed interface.

Built with **HTML, CSS, JavaScript, Node.js, Express.js, EJS, and MySQL**, the application combines an interactive frontend with server-side functionality and relational database integration.

## 📌 About the Project

CineSuggest is a full-stack web development project focused on building a dynamic movie discovery experience.

The application uses Express.js to handle server-side routing, EJS for dynamic page rendering, and MySQL to store and retrieve movie information.

By integrating a relational database, CineSuggest moves beyond static JavaScript-based movie data towards structured and database-driven content management.

## ✨ Features

- **Modern Navigation Bar** — Provides easy access to different sections of the platform.
- **Trending Movie Showcase** — Highlights featured movies with their information.
- **Genre Categories** — Browse movies across genres such as Action, Comedy, Drama, Sci-Fi, Thriller, Horror, Animation, and Romance.
- **Movie Collection** — Displays movie posters in an organized card-based layout.
- **Movie Ratings** — Shows ratings alongside movie titles.
- **Release Information** — Displays movie release years.
- **Dynamic Movie Details** — Uses Express.js routes and EJS templates to render individual movie information.
- **MySQL Database Integration** — Stores movie information in a relational database and retrieves records through database queries.
- **Modular Backend** — Organizes application logic and database operations into separate JavaScript modules.
- **Dark Theme** — Provides a consistent dark interface with blue accents.
- **Interactive UI** — Includes hover effects, transitions, and frontend interactions.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structuring web pages |
| CSS3 | Styling, layouts, animations, and responsiveness |
| JavaScript | Frontend interactivity and backend application logic |
| Node.js | Server-side JavaScript runtime |
| Express.js | Backend server and HTTP routing |
| EJS | Dynamic server-side page rendering |
| MySQL | Relational database for storing and retrieving movie data |
| mysql2 | Node.js to MySQL database connectivity |
| Font Awesome | Icons |
| Google Fonts | Typography |

## ⚙️ Application Architecture

CineSuggest follows a client-server architecture with MySQL as its data storage layer.

- **Frontend:** HTML, CSS, and JavaScript handle the user interface and interactions.
- **Backend:** Node.js and Express.js handle HTTP requests, application logic, and routing.
- **Templating:** EJS dynamically renders pages using data retrieved by the backend.
- **Database:** MySQL stores structured movie information, including titles, ratings, genres, release years, posters, and other movie details.
- **Database Connectivity:** The `mysql2` package enables the Express application to execute SQL queries and retrieve movie records.

### Data Flow

1. A user requests a movie page through the browser.
2. Express.js receives the HTTP request.
3. The corresponding route executes a MySQL query.
4. The database returns the requested movie information.
5. Express passes the retrieved data to the EJS template.
6. EJS renders the movie information into an HTML page.

## 🖥️ Project Preview

The interface includes:

- A navigation bar with a search interface.
- A featured movie section highlighting *Interstellar*.
- Genre selection categories.
- A movie gallery featuring popular titles.
- Individual movie information pages.

## 📂 Project Structure

```text
CineSuggest/
│
├── index.js                 # Express server and application routes
├── Data.js                  # Movie and watchlist data
├── package.json             # Project dependencies and scripts
│
├── views/                   # EJS templates
│   └── index.ejs
│
├── public/                  # Static frontend assets
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│
└── ...
```

*The structure is illustrative. Adjust filenames and folders to match the actual repository.*

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- MySQL Server
- Git

### 1. Clone the repository

```bash
git clone https://github.com/VobilisettiMahith/CineSuggest.git
```

### 2. Navigate to the project directory

```bash
cd CineSuggest
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the database

Create a MySQL database:

```sql
CREATE DATABASE delta_app;
```

Create the required `movies` table using the schema defined in the project.

Configure your database credentials using environment variables rather than hardcoding them in the application.

### 5. Start the application

```bash
node index.js
```

Open the local URL displayed by your Express server in your browser.

## 🎯 Learning Objectives

This project provides practical experience with:

- Semantic HTML and modern CSS layouts.
- JavaScript fundamentals and DOM manipulation.
- Event handling and frontend interactivity.
- Node.js and server-side JavaScript.
- Express.js routing and HTTP request handling.
- EJS templates and dynamic server-side rendering.
- CommonJS module imports and exports.
- MySQL database design and SQL queries.
- Connecting Node.js applications to relational databases.
- Fetching and managing database records.
- Understanding client-server communication and data flow.

## 🔮 Future Improvements

- Integrating a movie database API such as TMDB.
- Implementing a fully functional movie search experience.
- Adding genre-based filtering and sorting.
- Expanding movie detail pages with cast, directors, trailers, and descriptions.
- Implementing a persistent personal watchlist.
- Adding user authentication and account management.
- Improving mobile responsiveness.
- Adding loading states, validation, and error handling.
- Optimizing database queries and application performance.

## 👨‍💻 Author

**Mahith**

Computer Science and Engineering — Cybersecurity

Interested in full-stack development, software engineering, and building practical web applications.
