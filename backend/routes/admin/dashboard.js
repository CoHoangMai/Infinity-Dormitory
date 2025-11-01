const express = require('express');
const router = express.Router();
const { requireRole } = require('../../middleware/auth');

router.use(requireRole('admin'));

router.get('/dashboard', (req, res) => {
  // res.render('admin/dashboard', { title: 'Trang quản trị', user: req.session.user });
  res.redirect('/pages/admin-dashboard.html');
});

module.exports = router;
