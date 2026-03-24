import User from "../models/User.js";
import fs from "fs";
import crypto from "crypto";
import { validationResult } from "express-validator";
import { sendVerificationEmail } from "../config/mailer.js";

// ─── Login ───────────────────────────────────────────────────
export const loginUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    // Check if user has verified email
    if (user.status !== "Active") {
      return res.status(403).json({ success: false, message: "Please verify your email before logging in" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const backendUrl = process.env.SERVER_URL || "http://localhost:5000";

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        gender: user.gender,
        role: user.role,
        profilePic: user.profilePic ? `${backendUrl}${user.profilePic}` : null,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Error during login", error: error.message });
  }
};

export const registerUser = async (req, res) => {
  // fetch data from request body
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Delete uploaded file if validation fails
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }

  try {
    const { firstName, lastName, email, phone, gender, password, agreeTerms } =
      req.body;
    const normalizedEmail = email.toLowerCase();

    // Check if user already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Create new user
    const userData = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      gender: gender.toLowerCase(),
      password: password,
      agreeTerms: agreeTerms === true || agreeTerms === "true",
      status: "Inactive",
    };

    // Add profile picture if uploaded
    if (req.file) {
      userData.profilePic = `/uploads/profilePics/${req.file.filename}`;
    }

    const verificationToken = crypto.randomBytes(32).toString("hex");
    userData.emailVerificationToken = verificationToken;
    userData.emailVerificationTokenExpiresAt = new Date(
      Date.now() + 24 * 60 * 60 * 1000,
    );

    const newUser = new User(userData);
    await newUser.save();

    const verifyLink = `${process.env.SERVER_URL || "http://localhost:5000"}/api/auth/verify-email/${verificationToken}`;

    try {
      const subject = "Verify your ShopHub account";
      const html = `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937;max-width:560px;margin:auto;">
          <h2 style="margin-bottom:8px;">Welcome, ${newUser.firstName}!</h2>
          <p style="margin-top:0;">Thanks for registering. Please verify your email to activate your account.</p>
          <p>
            <a href="${verifyLink}" style="display:inline-block;padding:10px 18px;background:#6366f1;color:#ffffff;text-decoration:none;border-radius:6px;">
              Verify Email
            </a>
          </p>
          <p>If the button does not work, open this link:</p>
          <p><a href="${verifyLink}">${verifyLink}</a></p>
          <p style="font-size:12px;color:#6b7280;">This link will expire in 24 hours.</p>
        </div>
      `;

      await sendVerificationEmail({
        toEmail: newUser.email,
        subject,
        html,
      });
    } catch (mailError) {
      await User.findByIdAndDelete(newUser._id);

      if (req.file) {
        fs.unlinkSync(req.file.path);
      }

      return res.status(500).json({
        success: false,
        message: "Unable to send verification email. Please try again.",
        error: mailError.message,
      });
    }

    // Return success without password
    const userResponse = {
      _id: newUser._id,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      email: newUser.email,
      phone: newUser.phone,
      gender: newUser.gender,
      profilePic: newUser.profilePic,
      status: newUser.status,
      createdAt: newUser.createdAt,
    };

    res.status(201).json({
      success: true,
      message:
        "Registration successful. Please verify your email to activate your account.",
      user: userResponse,
    });
  } catch (error) {
    // Delete uploaded file if there's an error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }

    console.error("Registration error:", error);

    res.status(500).json({
      success: false,
      message: "Error during registration",
      error: error.message,
    });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;
    const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
    const successUrl =
      process.env.VERIFICATION_SUCCESS_URL || `${clientUrl}/email-verification`;
    const failureUrl =
      process.env.VERIFICATION_FAILURE_URL || `${clientUrl}/email-verification`;

    if (!token) {
      return res.redirect(
        `${failureUrl}?status=error&message=${encodeURIComponent("Invalid verification link.")}`,
      );
    }

    const user = await User.findOne({
      emailVerificationToken: token,
      emailVerificationTokenExpiresAt: { $gt: new Date() },
    });

    if (!user) {
      return res.redirect(
        `${failureUrl}?status=error&message=${encodeURIComponent("Verification link is invalid or has expired.")}`,
      );
    }

    user.status = "Active";
    user.emailVerificationToken = null;
    user.emailVerificationTokenExpiresAt = null;
    await user.save();

    return res.redirect(
      `${successUrl}?status=success&message=${encodeURIComponent("Email verified successfully. Your account is now Active.")}`,
    );
  } catch {
    const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
    const failureUrl =
      process.env.VERIFICATION_FAILURE_URL || `${clientUrl}/email-verification`;
    return res.redirect(
      `${failureUrl}?status=error&message=${encodeURIComponent("Unable to verify email right now. Please try again later.")}`,
    );
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({
      success: true,
      users: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching users",
      error: error.message,
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching user",
      error: error.message,
    });
  }
};
