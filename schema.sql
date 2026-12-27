create table movies(
    id INT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    year INT,
    rating DECIMAL(3,1),
    genre JSON,
    duration VARCHAR(20),
    certificate VARCHAR(20),
    poster LONGTEXT,
    backdrop TEXT,
    description TEXT,
    director VARCHAR(100),
    writers JSON,
    cast JSON,
    trailer TEXT
);

create table watchlist(
    id INT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    poster LONGTEXT,
    description TEXT,
    year INT,
    genre JSON,
    duration VARCHAR(20)
);
