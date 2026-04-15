const { Sequelize } = require('sequelize');


const sequelize = new Sequelize({
  database: 'GestionMultiEntrepriseFinal',
  username: 'sa',
  password: '2020',
  host: 'localhost',
  port: 1433,
  dialect: 'mssql',
  dialectOptions: {
    options: {
      encrypt: false,
      trustServerCertificate: true,
      enableArithAbort: true
    }
  },
  logging: false
});

module.exports = sequelize;
