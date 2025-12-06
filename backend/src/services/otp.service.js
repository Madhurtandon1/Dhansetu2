// services/otp.service.js
let otpStore = {}; 
// Structure:
// otpStore[mobileNumber] = { otp: "123456", expiresAt: 1690000000 }

export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit
};

// Mock SMS service
export const sendOTPService = async (mobileNumber, otp) => {
  try {
    // Store OTP temporarily with 5 min expiry
    otpStore[mobileNumber] = {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000, // 5 mins
    };

    console.log(`📩 OTP for ${mobileNumber}: ${otp}`); // Demo (visible in backend logs)

    // If using real SMS provider in future:
    // await axios.post("sms-provider-endpoint", { message: `Your OTP is ${otp}`, to: mobileNumber });

    return true;
  } catch (error) {
    console.error("❌ OTP sending failed", error.message);
    throw new Error("OTP sending failure");
  }
};

// New verification service
export const verifyOTPService = (mobileNumber, submittedOtp) => {
  const entry = otpStore[mobileNumber];

  if (!entry) return false;
  if (Date.now() > entry.expiresAt) return false;

  return entry.otp === submittedOtp;
};