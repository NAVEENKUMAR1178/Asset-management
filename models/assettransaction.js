'use strict';
module.exports = (sequelize, DataTypes) => {
  const AssetTransaction = sequelize.define('AssetTransaction', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    asset_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'assets', key: 'id' } },
    employee_id: { type: DataTypes.INTEGER, references: { model: 'employees', key: 'id' } },
    transaction_type: {
      type: DataTypes.ENUM('issued', 'returned', 'scrapped', 'purchased'),
      allowNull: false
    },
    transaction_date: { type: DataTypes.DATEONLY, allowNull: false },
    return_reason: {
      type: DataTypes.ENUM('upgrade', 'repair', 'resignation', 'project_end', 'other'),
      allowNull: true
    },
    scrap_reason: { type: DataTypes.TEXT },
    remarks: { type: DataTypes.TEXT }
  }, { tableName: 'asset_transactions', timestamps: true, underscored: true });

  AssetTransaction.associate = (models) => {
    AssetTransaction.belongsTo(models.Asset, { foreignKey: 'asset_id', as: 'asset' });
    AssetTransaction.belongsTo(models.Employee, { foreignKey: 'employee_id', as: 'employee' });
  };

  return AssetTransaction;
};
