const express = require('express');
const router = express.Router();
const { Employee, Branch, Asset } = require('../models');
const { Op } = require('sequelize');

// List employees
router.get('/', async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { first_name: { [Op.iLike]: `%${search}%` } },
      { last_name: { [Op.iLike]: `%${search}%` } },
      { employee_code: { [Op.iLike]: `%${search}%` } },
      { email: { [Op.iLike]: `%${search}%` } },
      { department: { [Op.iLike]: `%${search}%` } }
    ];
    if (status === 'active') where.is_active = true;
    if (status === 'inactive') where.is_active = false;

    const employees = await Employee.findAll({
      where, include: [{ model: Branch, as: 'branch' }], order: [['first_name', 'ASC']]
    });
    res.render('employees/index', { title: 'Employees', employees, search, status });
  } catch (err) { next(err); }
});

// New form
router.get('/new', async (req, res, next) => {
  try {
    const branches = await Branch.findAll({ where: { is_active: true }, order: [['name', 'ASC']] });
    res.render('employees/form', { title: 'Add Employee', employee: {}, branches, action: '/employees', method: 'POST' });
  } catch (err) { next(err); }
});

// Create
router.post('/', async (req, res, next) => {
  try {
    await Employee.create(req.body);
    req.flash('success_msg', 'Employee added successfully!');
    res.redirect('/employees');
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      req.flash('error_msg', 'Employee code or email already exists.');
      return res.redirect('/employees/new');
    }
    next(err);
  }
});

// Show
router.get('/:id', async (req, res, next) => {
  try {
    const employee = await Employee.findByPk(req.params.id, {
      include: [{ model: Branch, as: 'branch' }]
    });
    if (!employee) { req.flash('error_msg', 'Employee not found.'); return res.redirect('/employees'); }
    const assets = await Asset.findAll({
      where: { assigned_to: employee.id, status: 'issued' },
      include: [{ model: require('../models').AssetCategory, as: 'category' }]
    });
    res.render('employees/show', { title: `${employee.first_name} ${employee.last_name}`, employee, assets });
  } catch (err) { next(err); }
});

// Edit form
router.get('/:id/edit', async (req, res, next) => {
  try {
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) { req.flash('error_msg', 'Employee not found.'); return res.redirect('/employees'); }
    const branches = await Branch.findAll({ where: { is_active: true }, order: [['name', 'ASC']] });
    res.render('employees/form', { title: 'Edit Employee', employee, branches, action: `/employees/${employee.id}?_method=PUT`, method: 'POST' });
  } catch (err) { next(err); }
});

// Update
router.put('/:id', async (req, res, next) => {
  try {
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) { req.flash('error_msg', 'Employee not found.'); return res.redirect('/employees'); }
    await employee.update(req.body);
    req.flash('success_msg', 'Employee updated successfully!');
    res.redirect(`/employees/${employee.id}`);
  } catch (err) { next(err); }
});

module.exports = router;
