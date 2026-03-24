import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { rules, validateField, validateAllFields } from "../../validation/formValidation";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const initialFormValues = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "",
    profilePic: null,
    password: "",
    confirmPassword: "",
    agreeTerms: false,
};

const validationRules = {
    firstName: [rules.required("First name is required"), rules.alphabetic("First name must contain only letters")],
    lastName: [rules.required("Last name is required"), rules.alphabetic("Last name must contain only letters")],
    email: [rules.required("Email is required"), rules.email("Please enter a valid email")],
    phone: [rules.required("Phone number is required"), rules.minLength(10, "Phone number must be at least 10 digits")],
    gender: [rules.required("Please select a gender")],
    profilePic: [
        rules.fileTypes(["image/jpeg", "image/png", "image/gif", "image/webp"], "Only JPEG, PNG, GIF, or WebP images are allowed"),
        rules.fileSize(5, "Profile picture must be smaller than 5MB"),
    ],
    password: [rules.required("Password is required"), rules.minLength(6, "Password must be at least 6 characters")],
    confirmPassword: [
        rules.required("Please confirm your password"),
        rules.minLength(6, "Confirm password must be at least 6 characters"),
        rules.matchField("password", "Passwords do not match"),
    ],
    agreeTerms: [rules.required("You must agree to the terms and conditions")],
};

const RegisterSample = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");
    const [previewImage, setPreviewImage] = useState("");

    const [formData, setFormData] = useState(initialFormValues);

    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const getInputClass = (fieldName, baseClass = "form-control") => (
        touched[fieldName] && errors[fieldName] ? `${baseClass} is-invalid` : baseClass
    );

    const updateFormValue = (fieldName, value) => {
        const updatedFormValues = { ...formData, [fieldName]: value };
        setFormData(updatedFormValues);

        if (touched[fieldName]) {
            const error = validateField(value, validationRules[fieldName] || [], updatedFormValues);
            setErrors((prev) => ({ ...prev, [fieldName]: error }));
        }

        if (fieldName === "profilePic") {
            if (value) {
                const reader = new FileReader();
                reader.onloadend = () => setPreviewImage(String(reader.result || ""));
                reader.readAsDataURL(value);
            } else {
                setPreviewImage("");
            }
        }
    };

    const handleChange = (e) => {
        const { name, type, checked, files, value } = e.target;
        const nextValue = type === "checkbox" ? checked : type === "file" ? (files?.[0] || null) : value;
        updateFormValue(name, nextValue);
    };

    const handleFieldBlur = (fieldName) => {
        setTouched((prev) => ({ ...prev, [fieldName]: true }));
        const error = validateField(formData[fieldName], validationRules[fieldName] || [], formData);
        setErrors((prev) => ({ ...prev, [fieldName]: error }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError("");

        const allTouched = Object.keys(formData).reduce((acc, key) => {
            acc[key] = true;
            return acc;
        }, {});
        setTouched(allTouched);

        const nextErrors = validateAllFields(formData, validationRules);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            return;
        }

        setLoading(true);

        try {
            const payload = new FormData();
            payload.append("firstName", formData.firstName.trim());
            payload.append("lastName", formData.lastName.trim());
            payload.append("email", formData.email.trim());
            payload.append("phone", formData.phone.trim());
            payload.append("gender", formData.gender);
            payload.append("password", formData.password);
            payload.append("confirmPassword", formData.confirmPassword);
            payload.append("agreeTerms", String(formData.agreeTerms));

            if (formData.profilePic) {
                payload.append("profilePic", formData.profilePic);
            }

            const response = await fetch(`${API_BASE_URL}/auth/register`, {
                method: "POST",
                body: payload,
            });

            const result = await response.json();

            if (!response.ok) {
                setApiError(result.message || "Registration failed. Please try again.");
                return;
            }

            alert("Registration successful! Redirecting to login...");
            navigate("/login");
        } catch (error) {
            setApiError("An unexpected error occurred. Please try again.");
            console.error("Registration error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5 py-lg-6">
            <div className="row justify-content-center">
                <div className="col-md-10 col-lg-8">
                    <div className="card border-0 shadow-sm" style={{ borderRadius: "12px", backgroundColor: "#fafbfc" }}>
                        <div className="card-body p-5 p-md-6">
                            <div className="text-center mb-5">
                                <h1 className="h2 fw-bolder mb-3" style={{ letterSpacing: "-0.5px" }}>
                                    Create Account
                                </h1>
                                <p className="text-muted mb-0" style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
                                    Join us today. Please fill in your details to get started.
                                </p>
                            </div>

                            {apiError && (
                                <div className="alert alert-danger alert-dismissible fade show mb-4" role="alert">
                                    <i className="bi bi-exclamation-circle me-2"></i>
                                    {apiError}
                                    <button type="button" className="btn-close" onClick={() => setApiError("")}></button>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} noValidate>
                                <div className="row">
                                    <div className="col-md-6 mb-4">
                                        <label htmlFor="firstName" className="form-label fw-500 mb-2">
                                            First Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="firstName"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            onBlur={() => handleFieldBlur("firstName")}
                                            className={getInputClass("firstName")}
                                            placeholder="John"
                                            style={{ borderRadius: "6px", padding: "0.7rem 1rem" }}
                                            disabled={loading}
                                        />
                                        {touched.firstName && errors.firstName && <div className="invalid-feedback d-block">{errors.firstName}</div>}
                                    </div>

                                    <div className="col-md-6 mb-4">
                                        <label htmlFor="lastName" className="form-label fw-500 mb-2">
                                            Last Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="lastName"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            onBlur={() => handleFieldBlur("lastName")}
                                            className={getInputClass("lastName")}
                                            placeholder="Doe"
                                            style={{ borderRadius: "6px", padding: "0.7rem 1rem" }}
                                            disabled={loading}
                                        />
                                        {touched.lastName && errors.lastName && <div className="invalid-feedback d-block">{errors.lastName}</div>}
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-md-6 mb-4">
                                        <label htmlFor="email" className="form-label fw-500 mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            onBlur={() => handleFieldBlur("email")}
                                            className={getInputClass("email")}
                                            placeholder="john.doe@example.com"
                                            style={{ borderRadius: "6px", padding: "0.7rem 1rem" }}
                                            disabled={loading}
                                        />
                                        {touched.email && errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
                                    </div>

                                    <div className="col-md-6 mb-4">
                                        <label htmlFor="phone" className="form-label fw-500 mb-2">
                                            Mobile Number *
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            onBlur={() => handleFieldBlur("phone")}
                                            className={getInputClass("phone")}
                                            placeholder="(123) 456-7890"
                                            style={{ borderRadius: "6px", padding: "0.7rem 1rem" }}
                                            disabled={loading}
                                        />
                                        {touched.phone && errors.phone && <div className="invalid-feedback d-block">{errors.phone}</div>}
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-md-6 mb-4">
                                        <label className="form-label fw-500 mb-2">Gender *</label>
                                        <div
                                            className={`p-3 border rounded-2 ${touched.gender && errors.gender
                                                ? "border-danger"
                                                : touched.gender && !errors.gender
                                                    ? "border-success"
                                                    : "border-secondary"
                                                }`}
                                        >
                                            {["male", "female", "other"].map((value) => (
                                                <div className="form-check form-check-inline" key={value}>
                                                    <input
                                                        className="form-check-input"
                                                        type="radio"
                                                        name="gender"
                                                        id={`gender-${value}`}
                                                        value={value}
                                                        checked={formData.gender === value}
                                                        onChange={handleChange}
                                                        onBlur={() => handleFieldBlur("gender")}
                                                        disabled={loading}
                                                    />
                                                    <label className="form-check-label" htmlFor={`gender-${value}`}>
                                                        {value.charAt(0).toUpperCase() + value.slice(1)}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                        {touched.gender && errors.gender && <div className="text-danger mt-1">{errors.gender}</div>}
                                    </div>

                                    <div className="col-md-6 mb-4">
                                        <label htmlFor="profilePic" className="form-label fw-500 mb-2">
                                            Profile Picture
                                        </label>
                                        <input
                                            type="file"
                                            id="profilePic"
                                            name="profilePic"
                                            accept="image/*"
                                            onChange={handleChange}
                                            onBlur={() => handleFieldBlur("profilePic")}
                                            className={getInputClass("profilePic")}
                                            style={{ borderRadius: "6px", padding: "0.7rem 1rem" }}
                                            disabled={loading}
                                        />
                                        {touched.profilePic && errors.profilePic && (
                                            <div className="invalid-feedback d-block">{errors.profilePic}</div>
                                        )}
                                        <small className="text-muted d-block mt-2">Supported formats: JPEG, PNG, GIF, WebP (Max 5MB)</small>
                                        {previewImage && (
                                            <div className="mt-3">
                                                <img
                                                    src={previewImage}
                                                    alt="Profile preview"
                                                    style={{ maxWidth: "100px", maxHeight: "100px", borderRadius: "6px" }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-md-6 mb-4">
                                        <label htmlFor="password" className="form-label fw-500 mb-2">
                                            Password *
                                        </label>
                                        <input
                                            type="password"
                                            id="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            onBlur={() => handleFieldBlur("password")}
                                            className={getInputClass("password")}
                                            placeholder="Minimum 6 characters"
                                            style={{ borderRadius: "6px", padding: "0.7rem 1rem" }}
                                            disabled={loading}
                                        />
                                        {touched.password && errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                                    </div>

                                    <div className="col-md-6 mb-4">
                                        <label htmlFor="confirmPassword" className="form-label fw-500 mb-2">
                                            Confirm Password *
                                        </label>
                                        <input
                                            type="password"
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            onBlur={() => handleFieldBlur("confirmPassword")}
                                            className={getInputClass("confirmPassword")}
                                            placeholder="Re-enter your password"
                                            style={{ borderRadius: "6px", padding: "0.7rem 1rem" }}
                                            disabled={loading}
                                        />
                                        {touched.confirmPassword && errors.confirmPassword && (
                                            <div className="invalid-feedback d-block">{errors.confirmPassword}</div>
                                        )}
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <div
                                        className={`form-check p-3 border rounded-2 ${touched.agreeTerms && errors.agreeTerms
                                            ? "border-danger"
                                            : touched.agreeTerms && !errors.agreeTerms
                                                ? "border-success"
                                                : "border-secondary"
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            id="agreeTerms"
                                            name="agreeTerms"
                                            checked={formData.agreeTerms}
                                            onChange={handleChange}
                                            onBlur={() => handleFieldBlur("agreeTerms")}
                                            className="form-check-input"
                                            disabled={loading}
                                        />
                                        <label className="form-check-label" htmlFor="agreeTerms">
                                            I agree to the <Link to="/terms-and-conditions" className="text-decoration-none">Terms &amp; Conditions</Link>
                                        </label>
                                        {touched.agreeTerms && errors.agreeTerms && <div className="text-danger mt-1">{errors.agreeTerms}</div>}
                                    </div>
                                </div>

                                <div className="d-grid mb-4">
                                    <button type="submit" className="btn btn-primary btn-lg fw-500" disabled={loading}>
                                        {loading ? "Creating Account..." : "Create Account"}
                                    </button>
                                </div>

                                <div className="text-center">
                                    <span className="text-muted" style={{ fontSize: "0.9rem" }}>
                                        Already have an account?
                                    </span>
                                    <Link to="/login" className="text-decoration-none">
                                        Login here
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterSample;
