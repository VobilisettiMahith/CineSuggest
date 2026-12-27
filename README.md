# 🎬 CineSuggest — Movie Discovery Platform

CineSuggest is a full-stack movie discovery and watchlist management application featuring a cinematic dark-themed interface, dynamic movie exploration, and persistent MySQL database integration.

Built using **Node.js, Express.js, EJS, JavaScript, and MySQL**, the application has evolved from an in-memory prototype into a database-driven web platform.

## ✨ Features

- **Movie Discovery** — Explore trending movies through a cinematic, poster-based interface.
- **Movie Search** — Search for movies by title using database-driven queries.
- **Genre-Based Filtering** — Browse movies across different genres using MySQL JSON queries.
- **Dynamic Movie Pages** — Explore ratings, descriptions, cast, directors, runtime, and trailers.
- **Persistent Watchlist** — Add, remove, and manage saved movies using MySQL.
- **Empty Watchlist Handling** — Conditional redirection and frontend feedback.
- **Database Seeding** — Populate the database using predefined movie datasets.
- **Environment-Based Configuration** — Manage database credentials securely using environment variables.
- **Interactive UI** — Dark theme, hover effects, transitions, and dynamic navigation.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Template Engine | EJS |
| Database | MySQL |
| Database Connectivity | mysql2 |
| Configuration | dotenv |
| Version Control | Git, GitHub |

## ⚙️ Architecture

```text
Client Browser
      ↕
Express.js Server
      ↕
MySQL Database

Express.js → EJS → Rendered HTML
```

The Express server handles HTTP requests, executes database queries, and passes retrieved movie information to EJS templates for dynamic server-side rendering.

MySQL provides persistent storage for the movie catalogue and watchlist records, with JSON-based attributes for genres, writers, and cast members.

## 📂 Project Structure

```text
CineSuggest/
├── index.js          # Server and application routes
├── Data.js           # Initial movie datasets
├── seed.js           # Database seeding
├── schema.sql        # Database schema
├── package.json      # Project dependencies
├── .gitignore
├── public/           # Static frontend assets
├── views/            # EJS templates
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/VobilisettiMahith/CineSuggest.git
cd CineSuggest
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure MySQL

Create the database:

```sql
CREATE DATABASE IF NOT EXISTS movie_table;
USE movie_table;
```

Execute the SQL statements provided in `schema.sql` to create the required tables.

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=movie_table
```

The `.env` file is excluded from version control.

### 5. Seed the database

```bash
node seed.js
```

### 6. Start the application

```bash
node index.js
```

Navigate to `/landingHomePage` on the local server.

## 📈 Development Milestones

- [x] Cinematic homepage and movie gallery
- [x] Dynamic movie information pages
- [x] Movie search and genre filtering
- [x] Watchlist management
- [x] Migration from in-memory storage to MySQL
- [x] Persistent database operations
- [x] Environment-based database configuration
- [ ] User authentication and personalized watchlists
- [ ] External movie API integration
- [ ] Production deployment

## 🔮 Future Improvements

- User authentication and personalized recommendations.
- Advanced search, sorting, and filtering.
- TMDB API integration.
- Parameterized queries and improved error handling.
- Database connection pooling and schema normalization.
- Improved mobile responsiveness.
- Automated testing and cloud deployment.

## 👨‍💻 Author

**Vobilisetti Mahith**

Computer Science and Engineering — Cybersecurity

Amrita Vishwa Vidyapeetham, Coimbatore

[GitHub Profile](https://github.com/VobilisettiMahith)

---

*An actively evolving full-stack project focused on practical software engineering and database-driven web development.*