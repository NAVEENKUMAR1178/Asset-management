'use strict';
module.exports = {
  up: async (queryInterface) => {
    const now = new Date();
    await queryInterface.bulkInsert('employees', [
      { employee_code: 'EMP001', first_name: 'Rajesh', last_name: 'Kumar', email: 'rajesh.kumar@company.com', phone: '9876543210', department: 'IT', designation: 'Senior Developer', branch_id: 1, date_of_joining: '2020-01-15', is_active: true, created_at: now, updated_at: now },
      { employee_code: 'EMP002', first_name: 'Priya', last_name: 'Sharma', email: 'priya.sharma@company.com', phone: '9876543211', department: 'HR', designation: 'HR Manager', branch_id: 1, date_of_joining: '2019-06-01', is_active: true, created_at: now, updated_at: now },
      { employee_code: 'EMP003', first_name: 'Amit', last_name: 'Patel', email: 'amit.patel@company.com', phone: '9876543212', department: 'Sales', designation: 'Sales Executive', branch_id: 2, date_of_joining: '2021-03-10', is_active: true, created_at: now, updated_at: now },
      { employee_code: 'EMP004', first_name: 'Sneha', last_name: 'Nair', email: 'sneha.nair@company.com', phone: '9876543213', department: 'IT', designation: 'System Admin', branch_id: 3, date_of_joining: '2018-11-20', is_active: true, created_at: now, updated_at: now },
      { employee_code: 'EMP005', first_name: 'Vikram', last_name: 'Singh', email: 'vikram.singh@company.com', phone: '9876543214', department: 'Finance', designation: 'Accounts Manager', branch_id: 2, date_of_joining: '2022-07-05', is_active: false, created_at: now, updated_at: now }
    ]);

    await queryInterface.bulkInsert('assets', [
      { asset_uid: 'AST-2024-0001', serial_number: 'SN-DELL-001', category_id: 1, make: 'Dell', model: 'Inspiron 15 3511', purchase_date: '2023-01-10', purchase_value: 55000, branch_id: 1, status: 'issued', assigned_to: 1, warranty_expiry: '2026-01-10', created_at: now, updated_at: now },
      { asset_uid: 'AST-2024-0002', serial_number: 'SN-HP-002', category_id: 1, make: 'HP', model: 'EliteBook 840 G9', purchase_date: '2023-03-15', purchase_value: 72000, branch_id: 1, status: 'in_stock', assigned_to: null, warranty_expiry: '2026-03-15', created_at: now, updated_at: now },
      { asset_uid: 'AST-2024-0003', serial_number: 'SN-APPLE-003', category_id: 3, make: 'Apple', model: 'iPhone 14 Pro', purchase_date: '2023-05-20', purchase_value: 89000, branch_id: 1, status: 'issued', assigned_to: 2, warranty_expiry: '2024-05-20', created_at: now, updated_at: now },
      { asset_uid: 'AST-2024-0004', serial_number: 'SN-CISCO-004', category_id: 4, make: 'Cisco', model: 'RV340 Router', purchase_date: '2022-11-01', purchase_value: 18000, branch_id: 2, status: 'in_stock', assigned_to: null, warranty_expiry: '2025-11-01', created_at: now, updated_at: now },
      { asset_uid: 'AST-2024-0005', serial_number: 'SN-LENOVO-005', category_id: 1, make: 'Lenovo', model: 'ThinkPad X1 Carbon', purchase_date: '2021-08-10', purchase_value: 95000, branch_id: 3, status: 'issued', assigned_to: 4, warranty_expiry: '2024-08-10', created_at: now, updated_at: now },
      { asset_uid: 'AST-2024-0006', serial_number: 'SN-SAMSUNG-006', category_id: 3, make: 'Samsung', model: 'Galaxy S22', purchase_date: '2022-04-05', purchase_value: 60000, branch_id: 2, status: 'in_stock', assigned_to: null, warranty_expiry: '2025-04-05', created_at: now, updated_at: now },
      { asset_uid: 'AST-2024-0007', serial_number: 'SN-HP-PRINT-007', category_id: 5, make: 'HP', model: 'LaserJet Pro M404dn', purchase_date: '2020-09-15', purchase_value: 22000, branch_id: 1, status: 'scrapped', assigned_to: null, warranty_expiry: '2023-09-15', notes: 'Paper feed mechanism broken', created_at: now, updated_at: now },
      { asset_uid: 'AST-2024-0008', serial_number: 'SN-BOSCH-008', category_id: 7, make: 'Bosch', model: 'GSB 550 Drill', purchase_date: '2023-02-28', purchase_value: 4500, branch_id: 3, status: 'in_stock', assigned_to: null, warranty_expiry: '2025-02-28', created_at: now, updated_at: now }
    ]);

    await queryInterface.bulkInsert('asset_transactions', [
      { asset_id: 1, employee_id: 1, transaction_type: 'purchased', transaction_date: '2023-01-10', remarks: 'New asset purchased', created_at: now, updated_at: now },
      { asset_id: 1, employee_id: 1, transaction_type: 'issued', transaction_date: '2023-01-15', remarks: 'Issued to Rajesh Kumar for development work', created_at: now, updated_at: now },
      { asset_id: 3, employee_id: 2, transaction_type: 'purchased', transaction_date: '2023-05-20', remarks: 'New asset purchased', created_at: now, updated_at: now },
      { asset_id: 3, employee_id: 2, transaction_type: 'issued', transaction_date: '2023-05-25', remarks: 'Issued to Priya Sharma', created_at: now, updated_at: now },
      { asset_id: 5, employee_id: 4, transaction_type: 'purchased', transaction_date: '2021-08-10', remarks: 'New asset purchased', created_at: now, updated_at: now },
      { asset_id: 5, employee_id: 4, transaction_type: 'issued', transaction_date: '2021-08-12', remarks: 'Issued to Sneha Nair', created_at: now, updated_at: now },
      { asset_id: 7, employee_id: null, transaction_type: 'purchased', transaction_date: '2020-09-15', remarks: 'New printer purchased', created_at: now, updated_at: now },
      { asset_id: 7, employee_id: null, transaction_type: 'scrapped', transaction_date: '2024-01-05', scrap_reason: 'Paper feed mechanism broken beyond repair, not cost effective to fix.', created_at: now, updated_at: now }
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('asset_transactions', null, {});
    await queryInterface.bulkDelete('assets', null, {});
    await queryInterface.bulkDelete('employees', null, {});
  }
};
