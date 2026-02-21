const { body } = require("express-validator");
const nodemailer = require("nodemailer");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const User = require("../models/User.model");

const otpStore = new Map();
const Register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }
  const otpRecord = otpStore.get(email);
  if (!otpRecord || !otpRecord.verified) {
    return res.status(400).json({ message: "OTP not verified" });
  }
  otpStore.delete(email);

  try {
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    // console.log(hashedPassword);
    
    const user = new User({
      name,
      email,
      password: hashedPassword,
    });
    await user.save(); //---------------------------------------------------------------
    const token = generateToken(user);
    res.status(201).json({ message: "User registered successfully", token , userId: user._id, name: user.name});
  } catch (error) {
    res.status(500).json({ message: `Internal Server Error ${error.message}` });
  }
};
const sendOtpRouuter = async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }
  try {
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }
    const otp = generateOTP();
    otpStore.set(email, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });
    await sendOTPEmail(email, otp); //---------------------------------------------------------------
    // console.log(`OTP for ${email} is ${otp}`); // For testing purposes
    res.status(200).json({ message: "OTP sent successfully " });
  } catch (error) {
    console.log(error);

    res
      .status(500)
      .json({ message: `Internal Server Error ${error.message}` });
  }
};

const VerifyOtp = (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ message: "Email and OTP are required" });
  }
  const record = otpStore.get(email);
  try {
    if (!record) {
      return res
        .status(400)
        .json({ message: "No OTP requested for this email" });
    }
    if (record.expiresAt < Date.now()) {
      otpStore.delete(email);
      return res.status(400).json({ message: "OTP has expired" });
    }
    // console.log(record.otp);

    if (record.otp != otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }
    otpStore.delete(email);
    otpStore.set(email, { verified: true });
    res.status(200).json({ message: "OTP verified successfully" });
  } catch (error) {
    res.status(500).json({ message: `Internal Server Error ${error.message}` });
  }
};

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};
const sendOTPEmail = async (email, otp) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your OTP Code",
    html: `
      <h2>Email Verification</h2>
      <p>Your OTP is:</p>
      <h1>${otp}</h1>
      <p>This expires in 5 minutes.</p>
    `,
  });
};

const EmailValidator = body("email")
  .notEmpty()
  .withMessage("Email is required")
  .trim()
  .isEmail()
  .withMessage("Invalid email address")
  .normalizeEmail();

const generateToken = (user) => {
  const token = jwt.sign(
    {
      userId: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" },
  );
  return token;
};


const loginUser = async (req, res) => {
  const {email,password}=req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  try{
    const user = await User.findOne({ email }).select("+password");
    // console.log(user.password,email,password);
    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid){
      return  res.status(400).json({ message: "Invalid password" });
    }
    const token = generateToken(user);
    res.status(200).json({ message: "Login successful", token, userId: user._id, name: user.name });
  }catch(error){
    res.status(500).json({ message: `Internal Server Error ${error.message}` });
  }
};

const forgotPasswordOtp = async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }
  try{
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }
    const otp = generateOTP();
    otpStore.set(email, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });
    await sendOTPEmail(email, otp); //---------------------------------------------------------------
    res.status(200).json({ message: "OTP sent successfully " });
  }catch(error){
    res.status(500).json({ message: `Internal Server Error ${error.message}` });
  }
};
const changePassword = async (req, res) => {
  const { email, newPassword } = req.body;
  if (!email || !newPassword) {
    return res.status(400).json({ message: "Email and new password are required" });
  }
  try {
    const record = otpStore.get(email);
    if (!record) {
      return res.status(400).json({ message: "No OTP requested for this email" });
    }
    if (record.verified !== true) {
      return res.status(400).json({ message: "OTP not verified" });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await User.updateOne({ email }, { password: hashedPassword });
    otpStore.delete(email);
    res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ message: `Internal Server Error ${error.message}` });
  }
};
module.exports = { EmailValidator, sendOtpRouuter, VerifyOtp, Register, loginUser,forgotPasswordOtp,changePassword, changePassword };