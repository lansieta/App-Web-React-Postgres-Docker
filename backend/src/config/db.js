import pg from 'pg'

export const dbConfig = {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
}

export const pool = new pg.Pool(dbConfig);

pool.query('SELECT NOW()', (err, res) => {
    console.log();
    console.log("--- DB ---")
    if (err) {
        console.error(`Error conectando a la base de datos '${dbConfig.database}': \n`, err.stack);
    } else {
        console.log(`Conexión exitosa a la base de datos '${dbConfig.database}' con puerto ${dbConfig.port}`);
        console.log("Fecha y hora de conexión:", res.rows[0].now)
    }
});
