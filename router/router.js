const express = require("express");
const author = require("../controllers/author/author");
const login = require("../controllers/author/login");
const logout = require("../controllers/author/logout");
const { addTest, getTest } = require("../controllers/author/updateTest/update");
const path = require("path");
const verifyToken = require("../authentication/auth");
const authController = require("../authentication/authController");

const User = require("../model/userModel");

const router = express.Router();
router.get("/download", (req, res) => {
  const filePath = path.join(__dirname, "..", "up", "up1.jpg");
  console.log(filePath);
  res.download(filePath, "up1.jpg", (err) => {
    if (err) {
      res.status(500).json({ message: "ফাইলটি পাওয়া যায়নি বা সমস্যা হয়েছে।" });
    }
  });
});
router.get("/gettest", verifyToken, getTest);
router.get("/me", async (req, res, next) => {});
router.post("/user", author);
router.post("/login", login);
router.post("/logout", logout);
router.post("/addtest", addTest);
router.post("/refreshtoken", authController);

module.exports = router;
