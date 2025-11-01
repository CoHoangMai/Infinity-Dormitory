// routes/admin/index.js
const express = require('express');
const router = express.Router();

// Gộp các route con
router.use('/', require('./auth'));
router.use('/', require('./dashboard'));

// /admin -> điều hướng theo user
router.get('/', (req, res) => {
  const user = req.session.user;
  if (user && user.role === 'admin') {
    return res.redirect('/admin/dashboard');
  }
  res.redirect('/admin/login')
});

module.exports = router;
