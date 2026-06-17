const express = require('express');
const router = express.Router();
const { AssetCategory, Asset } = require('../models');

router.get('/', async (req, res, next) => {
  try {
    const categories = await AssetCategory.findAll({
      include: [{ model: Asset, as: 'assets' }],
      order: [['name', 'ASC']]
    });
    res.render('categories/index', { title: 'Asset Categories', categories });
  } catch (err) { next(err); }
});

router.get('/new', (req, res) => {
  res.render('categories/form', { title: 'Add Category', category: {}, action: '/categories', method: 'POST' });
});

router.post('/', async (req, res, next) => {
  try {
    await AssetCategory.create(req.body);
    req.flash('success_msg', 'Category added successfully!');
    res.redirect('/categories');
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      req.flash('error_msg', 'Category name already exists.');
      return res.redirect('/categories/new');
    }
    next(err);
  }
});

router.get('/:id/edit', async (req, res, next) => {
  try {
    const category = await AssetCategory.findByPk(req.params.id);
    if (!category) { req.flash('error_msg', 'Category not found.'); return res.redirect('/categories'); }
    res.render('categories/form', { title: 'Edit Category', category, action: `/categories/${category.id}?_method=PUT`, method: 'POST' });
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const category = await AssetCategory.findByPk(req.params.id);
    if (!category) { req.flash('error_msg', 'Category not found.'); return res.redirect('/categories'); }
    await category.update(req.body);
    req.flash('success_msg', 'Category updated successfully!');
    res.redirect('/categories');
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const category = await AssetCategory.findByPk(req.params.id);
    if (!category) { req.flash('error_msg', 'Category not found.'); return res.redirect('/categories'); }
    await category.update({ is_active: !category.is_active });
    req.flash('success_msg', `Category ${category.is_active ? 'deactivated' : 'activated'} successfully!`);
    res.redirect('/categories');
  } catch (err) { next(err); }
});

module.exports = router;
