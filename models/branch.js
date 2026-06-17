'use strict';
module.exports = (sequelize, DataTypes) => {
  const Branch = sequelize.define('Branch', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    location: { type: DataTypes.STRING(200) },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, { tableName: 'branches', timestamps: true, underscored: true });

  Branch.associate = (models) => {
    Branch.hasMany(models.Employee, { foreignKey: 'branch_id', as: 'employees' });
    Branch.hasMany(models.Asset, { foreignKey: 'branch_id', as: 'assets' });
  };

  return Branch;
};
