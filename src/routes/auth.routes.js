const router = require("express").Router();
const { register, login,verifyEmail } = require("../controllers/auth.controller");

router.post("/register", register);
router.post("/login", login);
router.get("/verify-email/:token", verifyEmail);


module.exports = router;
