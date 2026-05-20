import express from 'express';
import mysql from 'mysql2';

const app = express();
const port = 3000;

//Configurar conexion a MySQL
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'base_empleados'
});

app.get('/', (req, res) => {
  connection.query('SELECT * FROM personal', (error, results) => {
    if (error) {
      res.status(500).send('Error al obtener datos');
    } else {
      res.json(results);
    }
  });
});

app.listen(port, () => {
  console.log(`Servidor web corriendo en http://localhost:${port}`);
});
