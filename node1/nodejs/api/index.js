const express = require('express');
const { Pool } = require('pg');
const path = require('path');
const app = express();
const port = 8080;

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: 5432,
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/check', async (req, res) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    res.send(`Conexión exitosa a PostgreSQL: ${result.rows[0].now}`);
    client.release();
  } catch (err) {
    console.error('Error de conexión a PostgreSQL:', err);
    res.status(500).send('Error de conexión');
  }
});

// Ruta para obtener datos de una tabla (ejemplo)
app.get('/data', async (req, res) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM dato');
    res.json(result.rows);
    client.release();
  } catch (err) {
    console.error('Error consultando datos:', err);
    res.status(500).send('Error consultando datos');
  }
});

app.listen(port, () => {
  console.log(`API Node.js corriendo en puerto ${port}`);
});