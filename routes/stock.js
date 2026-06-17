const express = require('express');
const router = express.Router();
const { Asset, AssetCategory, Branch, sequelize } = require('../models');
const { Op } = require('sequelize');

router.get('/', async (req, res, next) => {
  try {
    const assets = await Asset.findAll({
      where: { status: 'in_stock' },
      include: [
        { model: AssetCategory, as: 'category' },
        { model: Branch, as: 'branch' }
      ],
      order: [['branch_id', 'ASC'], ['category_id', 'ASC']]
    });

    // Group by branch
    const branchMap = {};
    let grandTotal = 0;
    let grandCount = 0;

    assets.forEach(asset => {
      const branchName = asset.branch ? asset.branch.name : 'Unassigned';
      if (!branchMap[branchName]) branchMap[branchName] = { assets: [], total: 0, count: 0 };
      branchMap[branchName].assets.push(asset);
      branchMap[branchName].total += parseFloat(asset.purchase_value || 0);
      branchMap[branchName].count++;
      grandTotal += parseFloat(asset.purchase_value || 0);
      grandCount++;
    });

    res.render('stock/index', {
      title: 'Stock View',
      branchMap,
      grandTotal,
      grandCount,
      allAssets: assets
    });
  } catch (err) { next(err); }
});

module.exports = router;
