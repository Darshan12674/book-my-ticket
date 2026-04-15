TRUNCATE TABLE seats RESTART IDENTITY;

CREATE TABLE IF NOT EXISTS seats (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    isbooked INT DEFAULT 0
);

DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100),
    email VARCHAR(300) UNIQUE NOT NULL, -- <--- Yeh column hona zaroori hai
    password TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO seats(isbooked)
SELECT 0 FROM generate_series(1, 20)
ON CONFLICT DO NOTHING;
SELECT * FROM seats