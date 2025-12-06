import { User } from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { generateOTP, verifyOTPService } from "../services/otp.service.js";

// ===============================
// Beneficiary: Request OTP
// POST /api/auth/send-otp
// ===============================
// backend/controllers/auth.controller.js

// controllers/auth.controller.js

export const sendOTP = async (req, res) => {
  try {
    const { mobileNumber } = req.body;

    if (!mobileNumber) {
      return res.status(400).json({ message: "Mobile number required" });
    }

    let user = await User.findOne({ mobileNumber });

    // Create beneficiary if not exist
    if (!user) {
      user = await User.create({ mobileNumber, role: "beneficiary" });
    }

    const OTP = "123456"; // Hardcoded for testing

    user.tempOtp = OTP;
    user.otpExpires = Date.now() + 5 * 60 * 1000; // 5 min expiry
    await user.save();

    console.log("📩 OTP generated:", OTP);

    return res.status(200).json({ message: "OTP sent successfully" });

  } catch (error) {
    console.error("❌ sendOTP error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};



// auth.controller.js

//import jwt from "jsonwebtoken";

export const verifyOTP = async (req, res) => {
  try {
    const { otp } = req.body;

    if (!otp) return res.status(400).json({ message: "OTP required" });

    const VALID_OTP = "123456";   // fixed OTP for testing

    if (otp !== VALID_OTP) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // Create temporary user session
    const token = jwt.sign(
      { role: "beneficiary" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      message: "OTP verified successfully",
      token,
      role: "beneficiary"
    });

  } catch (error) {
    console.error("❌ verifyOTP error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};







// ===============================
// Officer Login (Employee ID + Password)
// POST /api/auth/officer-login
// ===============================
export const officerLogin = async (req, res) => {
  try {
    const { employeeId, password } = req.body;

    if (!employeeId || !password) {
      return res.status(400).json({ message: "Employee ID and password required" });
    }

    const officer = await User.findOne({ employeeId }).select("+passwordHash");
    if (!officer) {
      return res.status(404).json({ message: "Officer not found" });
    }

    const match = await bcrypt.compare(password, officer.passwordHash);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: officer._id, role: officer.role, employeeId: officer.employeeId },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      message: "Officer login successful",
      token,
      officer
    });

  } catch (error) {
    console.error("❌ officerLogin error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
