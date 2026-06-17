const express = require('express');
const router = express.Router();
const { Asset, AssetCategory, Branch, Employee, AssetTransaction } = require('../models');
const { Op } = require('sequelize');

// List
router.get('/', async (req, res, next) => {
  try {
    const { search, category, status, branch } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { make: { [Op.iLike]: `%${search}%` } },
      { model: { [Op.iLike]: `%${search}%` } },
      { asset_uid: { [Op.iLike]: `%${search}%` } },
      { serial_number: { [Op.iLike]: `%${search}%` } }
    ];
    if (category) where.category_id = category;
    if (status) where.status = status;
    if (branch) where.branch_id = branch;

    const [assets, categories, branches] = await Promise.all([
      Asset.findAll({
        where,
        include: [
          { model: AssetCategory, as: 'category' },
          { model: Branch, as: 'branch' },
          { model: Employee, as: 'assignee', attributes: ['id', 'first_name', 'last_name', 'employee_code'] }
        ],
        order: [['created_at', 'DESC']]
      }),
      AssetCategory.findAll({ where: { is_active: true }, order: [['name', 'ASC']] }),
      Branch.findAll({ where: { is_active: true }, order: [['name', 'ASC']] })
    ]);

    res.render('assets/index', { title: 'Assets', assets, categories, branches, search, category, status, branch });
  } catch (err) { next(err); }
});

// New form
router.get('/new', async (req, res, next) => {
  try {
    const [categories, branches] = await Promise.all([
      AssetCategory.findAll({ where: { is_active: true }, order: [['name', 'ASC']] }),
      Branch.findAll({ where: { is_active: true }, order: [['name', 'ASC']] })
    ]);
    res.render('assets/form', { title: 'Add Asset', asset: {}, categories, branches, action: '/assets', method: 'POST' });
  } catch (err) { next(err); }
});

// Create
router.post('/', async (req, res, next) => {
  try {
    const asset = await Asset.create(req.body);
    await AssetTransaction.create({
      asset_id: asset.id, employee_id: null, transaction_type: 'purchased',
      transaction_date: asset.purchase_date || new Date(), remarks: 'Asset purchased and added to inventory'
    });
    req.flash('success_msg', 'Asset added successfully!');
    res.redirect('/assets');
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      req.flash('error_msg', 'Asset UID or Serial Number already exists.');
      return res.redirect('/assets/new');
    }
    next(err);
  }
});

// Show
router.get('/:id', async (req, res, next) => {
  try {
    const asset = await Asset.findByPk(req.params.id, {
      include: [
        { model: AssetCategory, as: 'category' },
        { model: Branch, as: 'branch' },
        { model: Employee, as: 'assignee' }
      ]
    });
    if (!asset) { req.flash('error_msg', 'Asset not found.'); return res.redirect('/assets'); }
    const transactions = await AssetTransaction.findAll({
      where: { asset_id: asset.id },
      include: [{ model: Employee, as: 'employee', attributes: ['first_name', 'last_name', 'employee_code'] }],
      order: [['transaction_date', 'DESC']]
    });
    res.render('assets/show', { title: `Asset: ${asset.asset_uid}`, asset, transactions });
  } catch (err) { next(err); }
});

// Edit form
router.get('/:id/edit', async (req, res, next) => {
  try {
    const [asset, categories, branches] = await Promise.all([
      Asset.findByPk(req.params.id),
      AssetCategory.findAll({ where: { is_active: true }, order: [['name', 'ASC']] }),
      Branch.findAll({ where: { is_active: true }, order: [['name', 'ASC']] })
    ]);
    if (!asset) { req.flash('error_msg', 'Asset not found.'); return res.redirect('/assets'); }
    res.render('assets/form', { title: 'Edit Asset', asset, categories, branches, action: `/assets/${asset.id}?_method=PUT`, method: 'POST' });
  } catch (err) { next(err); }
});

// Update
router.put('/:id', async (req, res, next) => {
  try {
    const asset = await Asset.findByPk(req.params.id);
    if (!asset) { req.flash('error_msg', 'Asset not found.'); return res.redirect('/assets'); }
    await asset.update(req.body);
    req.flash('success_msg', 'Asset updated successfully!');
    res.redirect(`/assets/${asset.id}`);
  } catch (err) { next(err); }
});

module.exports = router;
