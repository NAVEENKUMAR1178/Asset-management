const express = require('express');
const router = express.Router();
const { Asset, AssetTransaction, Employee, AssetCategory, Branch } = require('../models');
const { Op } = require('sequelize');

router.get('/', async (req, res, next) => {
  try {
    const { asset_id, search } = req.query;
    let asset = null;
    let transactions = [];

    const allAssets = await Asset.findAll({
      attributes: ['id', 'asset_uid', 'make', 'model', 'serial_number', 'status'],
      order: [['asset_uid', 'ASC']]
    });

    if (asset_id) {
      asset = await Asset.findByPk(asset_id, {
        include: [
          { model: AssetCategory, as: 'category' },
          { model: Branch, as: 'branch' },
          { model: Employee, as: 'assignee' }
        ]
      });
      if (asset) {
        transactions = await AssetTransaction.findAll({
          where: { asset_id: asset.id },
          include: [{ model: Employee, as: 'employee', attributes: ['first_name', 'last_name', 'employee_code', 'department'] }],
          order: [['transaction_date', 'ASC'], ['created_at', 'ASC']]
        });
      }
    }

    res.render('history/index', { title: 'Asset History', allAssets, asset, transactions, asset_id });
  } catch (err) { next(err); }
});

module.exports = router;
