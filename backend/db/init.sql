-- Setup User and Database
CREATE USER vulgaria_user WITH PASSWORD 'password';
CREATE DATABASE vulgaria;
GRANT ALL PRIVILEGES ON DATABASE vulgaria TO vulgaria_user;

-- pour se connecter à la db, ça marche pour postgreSQL, ce que j'ai utilisé
\c vulgaria

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    reading_level TEXT DEFAULT 'intermediate' CHECK (reading_level IN ('beginner', 'intermediate', 'advanced')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE articles (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    original_content TEXT,
    simplified_content TEXT,
    source_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE comments (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    article_id INTEGER REFERENCES articles(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE chatbot (
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    response TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE logs (
    id SERIAL PRIMARY KEY,
    user_id INTEGER,
    action TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Pour donner les autorisations aux autres tables
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO vulgaria_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO vulgaria_user;