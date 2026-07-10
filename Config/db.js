const Sequelize = require('sequelize');

const db = new Sequelize('Zamato', 'root', 'Abhinav@2787', {
  host: 'localhost',
  port: 3306,
  dialect: 'mysql',
  logging: false,
  dialectOptions: {
    ssl: false,
  },
});

module.exports = db;
