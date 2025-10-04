require('reflect-metadata'); 
const express = require('express');
const cors = require('cors');
const { AppDataSource } = require('./config');

const ciudadesRouter = require('./routes/ciudades');
const atletasRouter = require('./routes/atletas');

const app = express();
app.use(cors());
app.use(express.json());


app.use('/ciudades', ciudadesRouter);
app.use('/atletas', atletasRouter);


const PORT = 3000;
AppDataSource.initialize()
  .then(() => {
    console.log('DataSource initialized.');
    app.listen(PORT, () => {
      console.log(`servidor en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error', err);
  });
