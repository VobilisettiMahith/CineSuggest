const express = require("express")
const app = express();
const port = 8080;
const path = require("path");




app.use((req, res, next) => {
    res.setHeader(
        "Referrer-Policy",
        "strict-origin-when-cross-origin"
    );
    next();
});



app.use(express.urlencoded({ extended: true }));



app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.listen(port, () => {
    console.log(`Listening to ${port}`);
})


//Database logic
const mysql = require('mysql2');

require("dotenv").config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD
});

// Rendering the main LandingPage
app.get("/landingHomePage", (req, res) => {
    let q = `select * from movies`;
    try {
        connection.query(q, (err, movies) => {
            if (err) throw err;
            res.render("landingpage.ejs", { movies });
        })
    } catch (err) {
        console.log(err);
        res.send("error in db");
    }

})

// Dynamically Rendering The MoviePage for Each Movie ( Click/SearchBar ) -- Helper Functions
function Handlerequest(req, res) {
    const name = req.params.moviename;
    let q = `select * from movies where title="${name.toLowerCase()}"`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            reqMov = result[0];
            res.render("index.ejs", { reqMov });
        })
    }
    catch (err) {
        console.log(err);
        res.send("Some error in DB");
    }

}
// Dynamically Rendering The MoviePage for Each Movie ( Click )
app.get("/movies/:moviename", Handlerequest)

// Dynamically Rendering The MoviePage for Each Movie ( SearchBar ) 
app.get("/search/:moviename", Handlerequest)

// Genre-Based Filtering
app.get("/landingHomePage/genres/:genre", (req, res) => {
    let reqGenre = req.params.genre;
    let q = `Select * from movies where json_contains(genre,'["${reqGenre}"]')`;
    try {
        connection.query(q, (err, movies) => {
            if (err) throw err;
            res.render("landingpage.ejs", { movies });
        })
    }
    catch (err) {
        console.log(err);
    }

})

// WatchList button
app.get("/landingHomePage/watchlist", (req, res) => {
    let q = `select * from watchlist`;
    try {
        connection.query(q, (err, watchlist) => {
            if (err) throw err;
            if (!watchlist.length) {
                res.redirect("/landingHomePage?emptyWatchList=true");
            }
            else {
                res.render("watchlist.ejs", { watchlist });
            }
        })
    }
    catch (err) {
        console.log(err);
        res.send("Some error in db");
    }
})

// Removing from the watchlist
app.get("/landingHomePage/remove-from-Watchlist/:title", (req, res) => {
    let name = req.params.title;
    let q1 = `delete from watchlist where title="${name}"`;
    let q2 = `select * from watchlist`;
    try {
        connection.query(q1, (err, result) => {
            if (err) throw err;
            connection.query(q2, (err, watchlist) => {
                if (err) throw err;
                if (!watchlist.length) {
                    res.redirect("/landingHomePage?emptyWatchList=true");
                }
                else {
                    res.redirect("/landingHomePage/watchlist");
                }
            })


        })
    }
    catch (err) {
        console.log(err);
    }
})

// Adding requirec Movie to Watchlist
app.get("/landingHomePage/add-to-Watchlist/:title", (req, res) => {
    let name = req.params.title;
    let q1 = `select * from movies where title="${name}"`;
    let q2 = `insert into watchlist (id,title,poster,description,year,genre,duration) values ?`;
    try {
        connection.query(q1, (err, result) => {
            if (err) throw err;
            values = result.map((movie) => [
                movie.id,
                movie.title,
                movie.poster,
                movie.description,
                movie.year,
                JSON.stringify(movie.genre),
                movie.duration
            ])
            connection.query(q2, [values], (err, results) => {
                if (err) throw err;
                console.log("Movies inserted successfully!");
                res.redirect("/landingHomePage/watchlist");
            });
        })
    } catch (err) {
        console.log(err);
    }

})








