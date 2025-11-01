const express = require('express');
const router = express.Router();

// GET /admin/login
router.get('/login', (req, res) => {
  res.render('admin/login', { title: 'Đăng nhập Quản lý', error: null });
});

// POST /admin/login
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Tài khoản demo
  if (username === 'admin' && password === 'admin123') {
    req.session.user = {
      username: 'admin',
      role: 'admin',
    };
    return res.redirect('/admin/dashboard');
  } else {
    res.render('admin/login', {
      title: 'Đăng nhập Quản lý',
      error: 'Sai tên đăng nhập hoặc mật khẩu',
    });
  }
});

// GET /admin/logout
/**router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/admin/login');
  });
});**/

module.exports = router;
