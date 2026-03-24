import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import { rules, useFormValidation } from '../validation/formValidation';

const Register = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState(null);
    const [profilePreview, setProfilePreview] = useState('');

    const validationRules = {
        firstName: [rules.required('First name is required'), rules.alphabetic('First name must contain only letters')],
        lastName: [rules.required('Last name is required'), rules.alphabetic('Last name must contain only letters')],
        email: [rules.required('Email is required'), rules.email('Please enter a valid email')],
        phone: [rules.required('Phone number is required'), rules.minLength(10, 'Phone number must be at least 10 digits')],
        gender: [rules.required('Please select a gender')],
        profilePic: [
            rules.required('Profile picture is required'),
            rules.fileTypes(['image/jpeg', 'image/png', 'image/webp'], 'Only JPEG, PNG, or WebP images are allowed'),
            rules.fileSize(3, 'Profile picture must be smaller than 3MB')
        ],
        password: [rules.required('Password is required'), rules.minLength(6, 'Password must be at least 6 characters'), rules.strongPassword('Password must contain uppercase, lowercase, number, and special character')],
        confirmPassword: [
            rules.required('Please confirm your password'),
            rules.minLength(6, 'Confirm password must be at least 6 characters'),
            rules.matchField('password', 'Passwords do not match')
        ],
        agreeTerms: [rules.required('You must agree to the terms and conditions')]
    };

    const handleRegisterSubmit = async (formData) => {
        setLoading(true);
        setApiError(null);
        try {
            const payload = new FormData();
            payload.append('firstName', formData.firstName);
            payload.append('lastName', formData.lastName);
            payload.append('email', formData.email);
            payload.append('phone', formData.phone);
            payload.append('gender', formData.gender);
            payload.append('password', formData.password);
            payload.append('confirmPassword', formData.confirmPassword);
            payload.append('agreeTerms', String(formData.agreeTerms));
            if (formData.profilePic) {
                payload.append('profilePic', formData.profilePic);
            }
            const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const response = await axios.post(`${apiBaseUrl}/api/auth/register`, payload);
            const result = response.data;
            if (result.success) {
                alert('Registration successful! Redirecting to login...');
                navigate('/login');
            } else {
                setApiError(result.error || 'Registration failed. Please try again.');
            }
        } catch (error) {
            setApiError(error?.response?.data?.message || error?.message || 'An unexpected error occurred. Please try again.');
            console.error('Registration error:', error);
        } finally {
            setLoading(false);
        }
    };

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, getInputClass } = useFormValidation({
        initialValues: {
            firstName: '', lastName: '', email: '', phone: '',
            gender: '', profilePic: null, password: '', confirmPassword: '',
            agreeTerms: false
        },
        validationRules,
        onSubmit: handleRegisterSubmit
    });

    useEffect(() => {
        if (!values.profilePic) { setProfilePreview(''); return; }
        const objectUrl = URL.createObjectURL(values.profilePic);
        setProfilePreview(objectUrl);
        return () => { URL.revokeObjectURL(objectUrl); };
    }, [values.profilePic]);

    const inputStyle = 'pro-input';

    return (
        <AuthCard
            title="Create Account"
            subtitle="Join us today. Please fill in your details to get started."
            columnClassName="col-md-10 col-lg-8"
            icon="bi-person-plus"
        >
            {apiError && (
                <div className="alert alert-danger alert-dismissible fade show mb-4 animate-in" role="alert" style={{ borderRadius: 'var(--sh-radius-sm)', border: 'none', background: 'rgba(244,63,94,0.08)', color: 'var(--sh-rose)' }}>
                    <i className="bi bi-exclamation-circle me-2"></i>
                    {apiError}
                    <button type="button" className="btn-close" onClick={() => setApiError(null)}></button>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6 mb-4">
                        <label htmlFor="firstName" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>First Name *</label>
                        <input type="text" className={`${getInputClass('firstName')} ${inputStyle}`} id="firstName" name="firstName" value={values.firstName} onChange={handleChange} onBlur={handleBlur} placeholder="John" disabled={loading} />
                        {touched.firstName && errors.firstName && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.firstName}</div>)}
                        {touched.firstName && !errors.firstName && (<div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Looks good!</div>)}
                    </div>
                    <div className="col-md-6 mb-4">
                        <label htmlFor="lastName" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Last Name *</label>
                        <input type="text" className={`${getInputClass('lastName')} ${inputStyle}`} id="lastName" name="lastName" value={values.lastName} onChange={handleChange} onBlur={handleBlur} placeholder="Doe" disabled={loading} />
                        {touched.lastName && errors.lastName && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.lastName}</div>)}
                        {touched.lastName && !errors.lastName && (<div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Looks good!</div>)}
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6 mb-4">
                        <label htmlFor="email" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Email Address *</label>
                        <input type="email" className={`${getInputClass('email')} ${inputStyle}`} id="email" name="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="john.doe@example.com" disabled={loading} />
                        {touched.email && errors.email && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.email}</div>)}
                        {touched.email && !errors.email && (<div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Looks good!</div>)}
                    </div>
                    <div className="col-md-6 mb-4">
                        <label htmlFor="phone" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Mobile Number *</label>
                        <input type="tel" className={`${getInputClass('phone')} ${inputStyle}`} id="phone" name="phone" value={values.phone} onChange={handleChange} onBlur={handleBlur} placeholder="(123) 456-7890" disabled={loading} />
                        {touched.phone && errors.phone && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.phone}</div>)}
                        {touched.phone && !errors.phone && (<div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Looks good!</div>)}
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6 mb-4">
                        <label className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Gender *</label>
                        <div
                            className="p-3 rounded-3"
                            style={{
                                border: `2px solid ${touched.gender && errors.gender ? 'var(--sh-rose)' : touched.gender && !errors.gender ? 'var(--sh-emerald)' : 'var(--sh-slate-200)'}`,
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {['male', 'female', 'other'].map(g => (
                                <div className="form-check form-check-inline" key={g}>
                                    <input className="form-check-input" type="radio" name="gender" id={`gender${g}`} value={g} onChange={handleChange} onBlur={handleBlur} checked={values.gender === g} disabled={loading} style={{ accentColor: 'var(--sh-indigo)' }} />
                                    <label className="form-check-label" htmlFor={`gender${g}`} style={{ textTransform: 'capitalize', fontSize: '0.9rem' }}>{g}</label>
                                </div>
                            ))}
                        </div>
                        {touched.gender && errors.gender && (<div style={{ fontSize: '0.82rem', color: 'var(--sh-rose)', marginTop: '0.25rem' }}>{errors.gender}</div>)}
                        {touched.gender && !errors.gender && (<div style={{ fontSize: '0.82rem', color: 'var(--sh-emerald)', marginTop: '0.25rem' }}>✓ Looks good!</div>)}
                    </div>
                    <div className="col-md-6 mb-4">
                        <label htmlFor="profilePic" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Profile Picture</label>
                        <input type="file" className={`${getInputClass('profilePic')} ${inputStyle}`} id="profilePic" name="profilePic" onChange={handleChange} onBlur={handleBlur} accept="image/png,image/jpeg,image/webp" disabled={loading} />
                        {touched.profilePic && errors.profilePic && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.profilePic}</div>)}
                        {touched.profilePic && !errors.profilePic && values.profilePic && (<div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Image selected!</div>)}
                        <small style={{ fontSize: '0.78rem', color: 'var(--sh-slate-400)' }} className="d-block mt-2">
                            Supported formats: JPEG, PNG, WebP (Max 3MB)
                        </small>
                        {profilePreview && (
                            <div className="mt-3">
                                <img src={profilePreview} alt="Profile preview" style={{ maxWidth: '80px', maxHeight: '80px', borderRadius: 'var(--sh-radius-sm)', border: '3px solid var(--sh-slate-200)' }} />
                            </div>
                        )}
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6 mb-4">
                        <label htmlFor="password" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Password *</label>
                        <input type="text" className={`${getInputClass('password')} ${inputStyle}`} id="password" name="password" value={values.password} onChange={handleChange} onBlur={handleBlur} placeholder="Minimum 6 characters" disabled={loading} />
                        {touched.password && errors.password && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.password}</div>)}
                        {touched.password && !errors.password && (<div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Looks good!</div>)}
                    </div>
                    <div className="col-md-6 mb-4">
                        <label htmlFor="confirmPassword" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Confirm Password *</label>
                        <input type="text" className={`${getInputClass('confirmPassword')} ${inputStyle}`} id="confirmPassword" name="confirmPassword" value={values.confirmPassword} onChange={handleChange} onBlur={handleBlur} placeholder="Re-enter your password" disabled={loading} />
                        {touched.confirmPassword && errors.confirmPassword && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.confirmPassword}</div>)}
                        {touched.confirmPassword && !errors.confirmPassword && (<div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Looks good!</div>)}
                    </div>
                </div>

                <div className="mb-4">
                    <div
                        className="form-check p-3 rounded-3"
                        style={{
                            border: `2px solid ${touched.agreeTerms && errors.agreeTerms ? 'var(--sh-rose)' : touched.agreeTerms && !errors.agreeTerms ? 'var(--sh-emerald)' : 'var(--sh-slate-200)'}`,
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <input type="checkbox" className={`form-check-input ${touched.agreeTerms && errors.agreeTerms ? 'is-invalid' : ''}`} id="agreeTerms" name="agreeTerms" checked={values.agreeTerms} onChange={handleChange} onBlur={handleBlur} disabled={loading} style={{ accentColor: 'var(--sh-indigo)' }} />
                        <label className="form-check-label" htmlFor="agreeTerms" style={{ fontSize: '0.88rem' }}>
                            I agree to the <Link to="/terms-and-conditions" className="text-decoration-none fw-600" style={{ color: 'var(--sh-indigo)' }}>Terms & Conditions</Link>
                        </label>
                        {touched.agreeTerms && errors.agreeTerms && (<div style={{ fontSize: '0.82rem', color: 'var(--sh-rose)', marginTop: '0.25rem' }}>{errors.agreeTerms}</div>)}
                    </div>
                </div>

                <div className="d-grid mb-4">
                    <button type="submit" className="btn btn-gradient btn-lg fw-600" disabled={loading} style={{ borderRadius: '50px', padding: '0.7rem 1.5rem' }}>
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                Creating Account...
                            </>
                        ) : (
                            'Create Account'
                        )}
                    </button>
                </div>

                <div className="text-center">
                    <span style={{ fontSize: '0.88rem', color: 'var(--sh-slate-500)' }}>Already have an account? </span>
                    <Link to="/login" className="text-decoration-none fw-600" style={{ color: 'var(--sh-indigo)' }}>
                        Login here
                    </Link>
                </div>
            </form>
        </AuthCard>
    );
};

export default Register;
