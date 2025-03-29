import mysql from "mysql2";
import dotenv from "dotenv"; dotenv.config();

// Database Setup 
export const databaseConnection = mysql.createPool({
    host: "localhost", 
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_SECRET,
    database: process.env.DATABASE_NAME
});

databaseConnection.getConnection((err, connection) => {
    if (err) {
        console.error(`DB Error: ${err.message}. \n`);
        console.warn('Terminating application.');
        return process.exit(1); 
    };

    console.info(`Successfully connected to ${process.env.DATABASE_NAME} database.`);
});

databaseConnection.on('error', (err) => {
    console.error(`Database Error: ${err}. \n`);
    console.warn('Terminating application.');
    return process.exit(1); 
});
