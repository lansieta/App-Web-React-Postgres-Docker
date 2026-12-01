import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import { pool } from './config/db.js'

const app = express();

// --- Middlewares ---
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// -- Rutas ---
// EJ: import userRoutes from './routes/user.routes.js';
// EJ: app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 3000;
const url = `http://localhost:${PORT}`;

app.listen(PORT, () => {
    console.log();
    console.log("----- BACKEND -----");
    console.log(`Servidor corriendo en ${url}`);
});
