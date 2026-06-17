const express = require('express');
const router = express.Router();
const { Asset, Employee, AssetTransaction, Branch, AssetCategory, sequelize } = require('../models');
const { Op } = require('sequelize');

router.get('/', async (req, res) => {
  try {
    const [totalAssets, totalEmployees, inStock, issued, scrapped, recentActivity] = await Promise.all([
      Asset.count({ where: { status: { [Op.ne]: 'scrapped' } } }),
      Employee.count({ where: { is_active: true } }),
      Asset.count({ where: { status: 'in_stock' } }),
      Asset.count({ where: { status: 'issued' } }),
      Asset.count({ where: { status: 'scrapped' } }),
      AssetTransaction.findAll({
        limit: 8,
        order: [['created_at', 'DESC']],
        include: [
          { model: Asset, as: 'asset', attributes: ['asset_uid', 'make', 'model'] },
          { model: Employee, as: 'employee', attributes: ['first_name', 'last_name'] }
        ]
      })
    ]);

    res.render('index', {
      title: 'Dashboard',
      stats: { totalAssets, totalEmployees, inStock, issued, scrapped },
      recentActivity
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
