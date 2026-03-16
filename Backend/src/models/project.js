const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Project', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    link: { type: DataTypes.STRING },
    tags: { type: DataTypes.STRING } // comma separated, or use join table
  });
};