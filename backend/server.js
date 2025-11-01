require('dotenv').config();       // load .env
const express = require('express');
const path = require('path');
const session = require('express-session');

const app = express();

// Serve static files (CSS/JS/images)
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../frontend/public')));
app.use('/pages', express.static(path.join(__dirname, '../frontend/pages')));

// Cấu hình EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../frontend/views'));

// Session setup
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 60*60*1000 } // 1h
}));

// Truyền user cho views
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Routes
const indexRouter = require('./routes/index');
const adminRoutes = require('./routes/admin');

app.use('/', indexRouter);
app.use('/admin', adminRoutes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
