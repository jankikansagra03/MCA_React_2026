import express from "express";
import { check } from "express-validator";
import { uploadProfilePic } from "../config/multer.js";
import {
  loginUser,
  registerUser,
  getAllUsers,
  getUserById,
  verifyEmail,
} from "../controllers/auth.controller.js";
import { validateFileUpload } from "../middleware/filevalidator.js";

const router = express.Router();

// Register user with file upload
router.post(
  "/register",
  uploadProfilePic.single("profilePic"),
  [
    check("firstName").notEmpty().withMessage("First name is required"),
    check("lastName").notEmpty().withMessage("Last name is required"),
    check("email").isEmail().withMessage("Valid email is required"),
    check("phone")
      .notEmpty()
      .withMessage("Phone number is required")
      .matches(/[0-9]+/)
      .withMessage("Phone number must contain only digits")
      .isLength({ min: 10 })
      .withMessage("Phone number must be at least 10 digits"),
    check("gender").notEmpty().withMessage("Gender is required"),
    check("password")
      .notEmpty()
      .withMessage("Password is required")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      )
      .withMessage(
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character",
      ),
    check("confirmPassword")
      .notEmpty()
      .withMessage("Confirm password is required")
      .custom((value, { req }) => {
        if (value !== req.body.password) {
          throw new Error("Passwords do not match");
        }
        return true;
      })
      .withMessage("Confirm password must match password"),
    check("agreeTerms")
      .isBoolean()
      .withMessage("You must agree to the terms and conditions"),
    ...validateFileUpload(
      "profile_picture",
      ["image/jpeg", "image/png", "image/webp"],
      2,
    ),
  ],
  registerUser,
);

// Login user
router.post(
  "/login",
  [
    check("email").isEmail().withMessage("Valid email is required"),
    check("password").notEmpty().withMessage("Password is required"),
  ],
  loginUser,
);

// Get all users
router.get("/users", getAllUsers);

// Get user by ID
router.get("/users/:id", getUserById);

// Verify email and activate user account
router.get("/verify-email/:token", verifyEmail);

export default router;
