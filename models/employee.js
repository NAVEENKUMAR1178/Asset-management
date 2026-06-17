'use strict';
module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define('Employee', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    employee_code: { type: DataTypes.STRING(20), allowNull: false, unique: true },
    first_name: { type: DataTypes.STRING(50), allowNull: false },
    last_name: { type: DataTypes.STRING(50), allowNull: false },
    email: { type: DataTypes.STRING(100), unique: true },
    phone: { type: DataTypes.STRING(20) },
    department: { type: DataTypes.STRING(100) },
    designation: { type: DataTypes.STRING(100) },
    branch_id: { type: DataTypes.INTEGER, references: { model: 'branches', key: 'id' } },
    date_of_joining: { type: DataTypes.DATEONLY },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, {
    tableName: 'employees',
    timestamps: true,
    underscored: true,
    getterMethods: {
      full_name() { return `${this.first_name} ${this.last_name}`; }
    }
  });

  Employee.associate = (models) => {
    Employee.belongsTo(models.Branch, { foreignKey: 'branch_id', as: 'branch' });
    Employee.hasMany(models.AssetTransaction, { foreignKey: 'employee_id', as: 'transactions' });
  };

  return Employee;
};
