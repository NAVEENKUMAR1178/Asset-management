'use strict';
module.exports = (sequelize, DataTypes) => {
  const AssetCategory = sequelize.define('AssetCategory', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    description: { type: DataTypes.TEXT },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, { tableName: 'asset_categories', timestamps: true, underscored: true });

  AssetCategory.associate = (models) => {
    AssetCategory.hasMany(models.Asset, { foreignKey: 'category_id', as: 'assets' });
  };

  return AssetCategory;
};
