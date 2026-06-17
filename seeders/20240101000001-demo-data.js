'use strict';
module.exports = {
  up: async (queryInterface) => {
    const now = new Date();
    await queryInterface.bulkInsert('branches', [
      { name: 'Head Office', location: 'Mumbai', is_active: true, created_at: now, updated_at: now },
      { name: 'Delhi Branch', location: 'New Delhi', is_active: true, created_at: now, updated_at: now },
      { name: 'Bangalore Branch', location: 'Bangalore', is_active: true, created_at: now, updated_at: now },
      { name: 'Chennai Branch', location: 'Chennai', is_active: true, created_at: now, updated_at: now }
    ]);

    await queryInterface.bulkInsert('asset_categories', [
      { name: 'Laptop', description: 'Portable computers', is_active: true, created_at: now, updated_at: now },
      { name: 'Desktop', description: 'Desktop computers', is_active: true, created_at: now, updated_at: now },
      { name: 'Mobile Phone', description: 'Smartphones and feature phones', is_active: true, created_at: now, updated_at: now },
      { name: 'Modem/Router', description: 'Network connectivity devices', is_active: true, created_at: now, updated_at: now },
      { name: 'Printer', description: 'Printers and scanners', is_active: true, created_at: now, updated_at: now },
      { name: 'Screw Driver', description: 'Hand tools - screwdrivers', is_active: true, created_at: now, updated_at: now },
      { name: 'Drill Machine', description: 'Power tools - drills', is_active: true, created_at: now, updated_at: now },
      { name: 'UPS', description: 'Uninterruptible Power Supply', is_active: true, created_at: now, updated_at: now },
      { name: 'Monitor', description: 'Display screens', is_active: true, created_at: now, updated_at: now },
      { name: 'Keyboard & Mouse', description: 'Input devices', is_active: true, created_at: now, updated_at: now }
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('asset_categories', null, {});
    await queryInterface.bulkDelete('branches', null, {});
  }
};
