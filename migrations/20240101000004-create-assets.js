'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('assets', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      asset_uid: { type: Sequelize.STRING(50), allowNull: false, unique: true },
      serial_number: { type: Sequelize.STRING(100), allowNull: false, unique: true },
      category_id: {
        type: Sequelize.INTEGER, allowNull: false,
        references: { model: 'asset_categories', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'RESTRICT'
      },
      make: { type: Sequelize.STRING(100), allowNull: false },
      model: { type: Sequelize.STRING(100), allowNull: false },
      description: { type: Sequelize.TEXT },
      purchase_date: { type: Sequelize.DATEONLY },
      purchase_value: { type: Sequelize.DECIMAL(12, 2) },
      branch_id: {
        type: Sequelize.INTEGER,
        references: { model: 'branches', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'SET NULL'
      },
      status: {
        type: Sequelize.ENUM('in_stock', 'issued', 'under_repair', 'scrapped'),
        defaultValue: 'in_stock'
      },
      assigned_to: {
        type: Sequelize.INTEGER,
        references: { model: 'employees', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'SET NULL',
        allowNull: true
      },
      warranty_expiry: { type: Sequelize.DATEONLY },
      notes: { type: Sequelize.TEXT },
      created_at: { allowNull: false, type: Sequelize.DATE },
      updated_at: { allowNull: false, type: Sequelize.DATE }
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('assets');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_assets_status"');
  }
};
