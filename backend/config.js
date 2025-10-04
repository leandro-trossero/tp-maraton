
const path = require('path');
const { DataSource } = require('typeorm');

const Ciudad = require('./entities/ciudad.entity');
const Atleta = require('./entities/atleta.entity');

const AppDataSource = new DataSource({
  type: 'sqlite',
  database: path.join(__dirname, 'database.sqlite'),
  synchronize: true, 
  logging: false,
  entities: [Ciudad, Atleta],
});

module.exports = { AppDataSource };
