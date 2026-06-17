const express = require('express');
const router = express.Router();
const { Asset, Employee, AssetTransaction, AssetCategory, Branch } = require('../models');
const { Op } = require('sequelize');

// ---- ISSUE ASSET ----
router.get('/issue', async (req, res, next) => {
  try {
    const [assets, employees] = await Promise.all([
      Asset.findAll({
        where: { status: 'in_stock' },
        include: [{ model: AssetCategory, as: 'category' }, { model: Branch, as: 'branch' }],
        order: [['asset_uid', 'ASC']]
      }),
      Employee.findAll({ where: { is_active: true }, order: [['first_name', 'ASC']] })
    ]);
    res.render('transactions/issue', { title: 'Issue Asset', assets, employees });
  } catch (err) { next(err); }
});

router.post('/issue', async (req, res, next) => {
  try {
    const { asset_id, employee_id, transaction_date, remarks } = req.body;
    const asset = await Asset.findByPk(asset_id);
    if (!asset || asset.status !== 'in_stock') {
      req.flash('error_msg', 'Asset is not available for issue.');
      return res.redirect('/transactions/issue');
    }
    await asset.update({ status: 'issued', assigned_to: employee_id });
    await AssetTransaction.create({ asset_id, employee_id, transaction_type: 'issued', transaction_date, remarks });
    req.flash('success_msg', 'Asset issued successfully!');
    res.redirect('/transactions/issue');
  } catch (err) { next(err); }
});

// ---- RETURN ASSET ----
router.get('/return', async (req, res, next) => {
  try {
    const assets = await Asset.findAll({
      where: { status: 'issued' },
      include: [
        { model: AssetCategory, as: 'category' },
        { model: Employee, as: 'assignee', attributes: ['id', 'first_name', 'last_name', 'employee_code'] }
      ],
      order: [['asset_uid', 'ASC']]
    });
    res.render('transactions/return', { title: 'Return Asset', assets });
  } catch (err) { next(err); }
});

router.post('/return', async (req, res, next) => {
  try {
    const { asset_id, return_reason, transaction_date, remarks } = req.body;
    const asset = await Asset.findByPk(asset_id);
    if (!asset || asset.status !== 'issued') {
      req.flash('error_msg', 'Asset is not currently issued.');
      return res.redirect('/transactions/return');
    }
    const employee_id = asset.assigned_to;
    const newStatus = return_reason === 'repair' ? 'under_repair' : 'in_stock';
    await asset.update({ status: newStatus, assigned_to: null });
    await AssetTransaction.create({ asset_id, employee_id, transaction_type: 'returned', transaction_date, return_reason, remarks });
    req.flash('success_msg', 'Asset returned successfully!');
    res.redirect('/transactions/return');
  } catch (err) { next(err); }
});

// ---- SCRAP ASSET ----
router.get('/scrap', async (req, res, next) => {
  try {
    const assets = await Asset.findAll({
      where: { status: { [Op.in]: ['in_stock', 'under_repair'] } },
      include: [
        { model: AssetCategory, as: 'category' },
        { model: Branch, as: 'branch' }
      ],
      order: [['asset_uid', 'ASC']]
    });
    res.render('transactions/scrap', { title: 'Scrap Asset', assets });
  } catch (err) { next(err); }
});

router.post('/scrap', async (req, res, next) => {
  try {
    const { asset_id, scrap_reason, transaction_date } = req.body;
    const asset = await Asset.findByPk(asset_id);
    if (!asset) { req.flash('error_msg', 'Asset not found.'); return res.redirect('/transactions/scrap'); }
    await asset.update({ status: 'scrapped', assigned_to: null });
    await AssetTransaction.create({ asset_id, employee_id: null, transaction_type: 'scrapped', transaction_date, scrap_reason });
    req.flash('success_msg', 'Asset marked as scrapped successfully!');
    res.redirect('/transactions/scrap');
  } catch (err) { next(err); }
});

module.exports = router;
