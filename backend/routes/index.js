const express = require("express");
const router = express.Router();

// Trang chủ
router.get("/", (req, res) => {
  res.render("index", { title: "Welcome to InfiDorm >//<" });
});

module.exports = router;
