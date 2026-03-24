import { Link } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import { rules, useFormValidation } from '../validation/formValidation';

const ResetPassword = () => {
    const { values, errors, touched, handleChange, handleBlur, handleSubmit, getInputClass } = useFormValidation({
        initialValues: { password: '', confirmPassword: '' },
        validationRules: {
            password: [rules.required('Password is required'), rules.minLength(6, 'Password must be at least 6 characters')],
            confirmPassword: [rules.required('Please confirm your password'), rules.matchField('password', 'Passwords do not match')]
        },
        onSubmit: () => {
            alert('Password has been reset successfully! You can now login with your new password.');
        }
    });

    return (
        <AuthCard
            title="Reset Password"
            subtitle="Choose a strong new password for your account."
            icon="bi-lock-fill"
        >
            <form onSubmit={handleSubmit} noValidate>
                <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>New Password</label>
                    <input id="password" name="password" type="password" className={`${getInputClass('password')} pro-input`} placeholder="Minimum 6 characters" value={values.password} onChange={handleChange} onBlur={handleBlur} />
                    {touched.password && errors.password && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.password}</div>)}
                    {touched.password && !errors.password && (<div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Looks good!</div>)}
                </div>

                <div className="mb-4">
                    <label htmlFor="confirmPassword" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Confirm New Password</label>
                    <input id="confirmPassword" name="confirmPassword" type="password" className={`${getInputClass('confirmPassword')} pro-input`} placeholder="Re-enter your password" value={values.confirmPassword} onChange={handleChange} onBlur={handleBlur} />
                    {touched.confirmPassword && errors.confirmPassword && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.confirmPassword}</div>)}
                    {touched.confirmPassword && !errors.confirmPassword && (<div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Passwords match!</div>)}
                </div>

                <div className="d-grid mb-4">
                    <button type="submit" className="btn btn-gradient btn-lg fw-600" style={{ borderRadius: '50px' }}>
                        <i className="bi bi-check-circle me-2" />Reset Password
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

export default ResetPassword;
