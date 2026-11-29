const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'dce_exam',
  '3vCA5dGWRVRSjRM.root',
  'Ta7ZAiET7mw8TGka',
  {
    host: 'gateway01.ap-southeast-1.prod.aws.tidbcloud.com',
    port: 4000,
    dialect: 'mysql',
    dialectOptions: {
      ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true
      }
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

module.exports = sequelize;