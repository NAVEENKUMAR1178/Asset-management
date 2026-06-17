'use strict';
module.exports = (sequelize, DataTypes) => {
  const Asset = sequelize.define('Asset', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    asset_uid: { type: DataTypes.STRING(50), allowNull: false, unique: true },
    serial_number: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    category_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'asset_categories', key: 'id' } },
    make: { type: DataTypes.STRING(100), allowNull: false },
    model: { type: DataTypes.STRING(100), allowNull: false },
    description: { type: DataTypes.TEXT },
    purchase_date: { type: DataTypes.DATEONLY },
    purchase_value: { type: DataTypes.DECIMAL(12, 2) },
    branch_id: { type: DataTypes.INTEGER, references: { model: 'branches', key: 'id' } },
    status: {
      type: DataTypes.ENUM('in_stock', 'issued', 'under_repair', 'scrapped'),
      defaultValue: 'in_stock'
    },
    assigned_to: {
      type: DataTypes.INTEGER,
      references: { model: 'employees', key: 'id' },
      allowNull: true
    },
    warranty_expiry: { type: DataTypes.DATEONLY },
    notes: { type: DataTypes.TEXT }
  }, { tableName: 'assets', timestamps: true, underscored: true });

  Asset.associate = (models) => {
    Asset.belongsTo(models.AssetCategory, { foreignKey: 'category_id', as: 'category' });
    Asset.belongsTo(models.Branch, { foreignKey: 'branch_id', as: 'branch' });
    Asset.belongsTo(models.Employee, { foreignKey: 'assigned_to', as: 'assignee' });
    Asset.hasMany(models.AssetTransaction, { foreignKey: 'asset_id', as: 'transactions' });
  };

  return Asset;
};
