const { Router } = require("express");

const {
  EmailValidator,
  sendOtpRouuter,
  VerifyOtp,
  Register,
  loginUser,
  forgotPasswordOtp,
  changePassword,
} = require("../controller/Auth.controller");

const router = Router();

router.post("/send-otp", EmailValidator, sendOtpRouuter);
router.post("/verify-otp", VerifyOtp);
router.post("/register", Register);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPasswordOtp);
router.post("/change-password", changePassword);

module.exports = router;
