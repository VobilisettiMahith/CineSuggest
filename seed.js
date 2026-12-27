const mysql = require('mysql2');
const { movies, watchlist, remainingwatchlist } = require("./Data.js");

require("dotenv").config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD
});

let query = 'insert into movies (id, title, year, rating, genre, duration, certificate,poster, backdrop, description, director, writers, cast, trailer) values ?';
let values = movies.map((movie) => [
    movie.id,
    movie.title,
    movie.year,
    movie.rating,
    JSON.stringify(movie.genre),
    movie.duration,
    movie.certificate,
    movie.poster,
    movie.backdrop,
    movie.description,
    movie.director,
    JSON.stringify(movie.writers),
    JSON.stringify(movie.cast),
    movie.trailer
]);

try {
    connection.query(query, [values],(err,results)=>{
        if(err) throw err;
        console.log("Movies inserted successfully!");
    });
    
} catch (err) {
    console.error(err);
}

query="insert into watchlist (id,title,poster,description,year,genre,duration) values ?"
values=watchlist.map((movie)=>[
    movie.id,
    movie.title,
    movie.poster,
    movie.description,
    movie.year,
    JSON.stringify(movie.genre),
    movie.duration
]);

try {
    connection.query(query, [values],(err,results)=>{
        if(err) throw err;
        console.log("Movies inserted successfully!");
    });
    
} catch (err) {
    console.error(err);
}

connection.end();