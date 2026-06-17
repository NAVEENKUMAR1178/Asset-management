'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('asset_transactions', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      asset_id: {
        type: Sequelize.INTEGER, allowNull: false,
        references: { model: 'assets', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'CASCADE'
      },
      employee_id: {
        type: Sequelize.INTEGER,
        references: { model: 'employees', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'SET NULL',
        allowNull: true
      },
      transaction_type: {
        type: Sequelize.ENUM('issued', 'returned', 'scrapped', 'purchased'),
        allowNull: false
      },
      transaction_date: { type: Sequelize.DATEONLY, allowNull: false },
      return_reason: {
        type: Sequelize.ENUM('upgrade', 'repair', 'resignation', 'project_end', 'other'),
        allowNull: true
      },
      scrap_reason: { type: Sequelize.TEXT },
      remarks: { type: Sequelize.TEXT },
      created_at: { allowNull: false, type: Sequelize.DATE },
      updated_at: { allowNull: false, type: Sequelize.DATE }
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('asset_transactions');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_asset_transactions_transaction_type"');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_asset_transactions_return_reason"');
  }
};
