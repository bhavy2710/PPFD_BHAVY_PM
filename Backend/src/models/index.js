import sequelize from "../config/db.js";
import UserModel from "./user.js";
import ProjectModel from "./project.js";

// initialize models
const User = UserModel(sequelize);
const Project = ProjectModel(sequelize);

// associations
User.hasMany(Project, {
  foreignKey: "ownerId",
  as: "projects",
});

Project.belongsTo(User, {
  foreignKey: "ownerId",
  as: "owner",
});

export { sequelize, User, Project };