 const { Sequelize } = require('sequelize');
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
});n
const User = require('./user')(sequelize);
const Project = require('./project')(sequelize);

User.hasMany(Project, { foreignKey: 'ownerId' });
Project.belongsTo(User, { foreignKey: 'ownerId' });

module.exports = { sequelize, User, Project };