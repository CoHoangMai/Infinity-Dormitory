function requireRole(role) {
  return (req, res, next) => {
    const user = req.session.user;
    if (!user || user.role !== role) {
      // redirect login tương ứng
      if (role === 'admin') return res.redirect('/admin/login');
      if (role === 'student') return res.redirect('/login/student');
      return res.redirect('/');
    }
    next();
  };
}

module.exports = { requireRole };
