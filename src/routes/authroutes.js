const express = require("express");
const router = express.Router();

const { register, loginUser } = require("../controller/authcontroller.js");
const authencationuser=require("../middleware/authmiddleware.js");
const{getProfile}=require("../controller/profile.controller.js")

router.post("/register", register);
router.post("/login", loginUser);
router.get("/profile", authencationuser, getProfile);
module.exports = router;