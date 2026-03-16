const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "database.sqlite"
});

const User = require("./user")(sequelize);
const Project = require("./project")(sequelize);

User.hasMany(Project, { foreignKey: "ownerId" });
Project.belongsTo(User, { foreignKey: "ownerId" });

module.exports = { sequelize, User, Project };