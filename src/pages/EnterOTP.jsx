import { Link } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import { rules, useFormValidation } from '../validation/formValidation';

const EnterOTP = () => {
    const { values, errors, touched, handleChange, handleBlur, handleSubmit, getInputClass } = useFormValidation({
        initialValues: { otp: '' },
        validationRules: {
            otp: [
                rules.required('OTP is required'),
                rules.minLength(6, 'OTP must be 6 digits'),
                rules.maxLength(6, 'OTP must be 6 digits'),
            ]
        },
        onSubmit: () => {
            alert('OTP verified successfully!');
        }
    });

    return (
        <AuthCard
            title="Enter OTP"
            subtitle="We've sent a 6-digit code to your email. Enter it below to continue."
            icon="bi-shield-lock"
        >
            <form onSubmit={handleSubmit} noValidate>
                <div className="mb-4">
                    <label htmlFor="otp" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>One-Time Password</label>
                    <input
                        id="otp"
                        name="otp"
                        type="text"
                        className={`${getInputClass('otp')} pro-input text-center`}
                        placeholder="● ● ● ● ● ●"
                        value={values.otp}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        maxLength={6}
                        style={{ letterSpacing: '0.5em', fontSize: '1.25rem', fontWeight: 700 }}
                    />
                    {touched.otp && errors.otp && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.otp}</div>)}
                    {touched.otp && !errors.otp && (<div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Valid OTP format!</div>)}
                </div>

                <div className="d-grid mb-4">
                    <button type="submit" className="btn btn-gradient btn-lg fw-600" style={{ borderRadius: '50px' }}>
                        <i className="bi bi-check-circle me-2" />Verify OTP
                    </button>
                </div>

                <div className="text-center">
                    <p style={{ color: 'var(--sh-slate-500)', fontSize: '0.88rem' }} className="mb-2">
                        Didn't receive the code?
                    </p>
                    <button type="button" className="btn btn-link text-decoration-none fw-600 p-0" style={{ color: 'var(--sh-indigo)', fontSize: '0.88rem' }}>
                        Resend OTP
                    </button>
                </div>

                <div className="text-center mt-4">
                    <Link to="/forgot-password" className="text-decoration-none fw-500" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-400)' }}>
                        <i className="bi bi-arrow-left me-1" />Change Email
                    </Link>
                </div>
            </form>
        </AuthCard>
    );
};

export default EnterOTP;
