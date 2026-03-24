import { Link } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import { rules, useFormValidation } from '../validation/formValidation';

const ForgotPassword = () => {
    const { values, errors, touched, handleChange, handleBlur, handleSubmit, getInputClass } = useFormValidation({
        initialValues: { email: '' },
        validationRules: {
            email: [rules.required('Email is required'), rules.email('Please enter a valid email')]
        },
        onSubmit: () => {
            alert('If this email exists in our system, you will receive an OTP shortly.');
        }
    });

    return (
        <AuthCard
            title="Forgot Password"
            subtitle="Enter your email address and we'll send you a code to reset your password."
            icon="bi-key"
        >
            <form onSubmit={handleSubmit} noValidate>
                <div className="mb-4">
                    <label htmlFor="email" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Email Address</label>
                    <input id="email" name="email" type="email" className={`${getInputClass('email')} pro-input`} placeholder="you@example.com" value={values.email} onChange={handleChange} onBlur={handleBlur} />
                    {touched.email && errors.email && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.email}</div>)}
                    {touched.email && !errors.email && (<div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Looks good!</div>)}
                </div>

                <div className="d-grid mb-4">
                    <button type="submit" className="btn btn-gradient btn-lg fw-600" style={{ borderRadius: '50px' }}>
                        <i className="bi bi-send me-2" />Send OTP
                    </button>
                </div>

                <div className="text-center">
                    <Link to="/login" className="text-decoration-none fw-500" style={{ fontSize: '0.88rem', color: 'var(--sh-indigo)' }}>
                        <i className="bi bi-arrow-left me-1" />Back to Login
                    </Link>
                </div>
            </form>
        </AuthCard>
    );
};

export default ForgotPassword;
