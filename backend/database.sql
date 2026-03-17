CREATE DATABASE todo;

CREATE TABLE todo (
    id SERIAL PRIMARY KEY,
    description VARCHAR(255) NOT NULL,
	dateCreated TIMESTAMP,
	lastModifed TIMESTAMP,
	isCompleted BOOLEAN
);