import { useState } from 'react';
import { useAuth } from '../context/useAuth';
import PageHeader from '../components/PageHeader';
import { rules, useFormValidation } from '../validation/formValidation';

const ChangePassword = () => {
    const { user } = useAuth();
    const [submitMsg, setSubmitMsg] = useState({ type: '', text: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, getInputClass } = useFormValidation({
        initialValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
        validationRules: {
            currentPassword: [rules.required('Current password is required')],
            newPassword: [
                rules.required('New password is required'),
                rules.minLength(8),
                rules.strongPassword(),
            ],
            confirmPassword: [
                rules.required('Please confirm your new password'),
                rules.matchField('newPassword', 'Passwords do not match'),
            ],
        },
        onSubmit: async () => {
            setIsSubmitting(true);
            setSubmitMsg({ type: '', text: '' });
            try {
                // Placeholder API call
                await new Promise(resolve => setTimeout(resolve, 1000));
                setSubmitMsg({ type: 'success', text: 'Password changed successfully!' });
            } catch {
                setSubmitMsg({ type: 'danger', text: 'Failed to change password. Please try again.' });
            } finally {
                setIsSubmitting(false);
            }
        },
    });

    if (!user) return null;

    const fields = [
        { name: 'currentPassword', label: 'Current Password', icon: 'bi-lock' },
        { name: 'newPassword', label: 'New Password', icon: 'bi-key' },
        { name: 'confirmPassword', label: 'Confirm New Password', icon: 'bi-check-circle' },
    ];

    return (
        <>
            <PageHeader title="Change Password" icon="bi-key" subtitle="Update your account password" />
            <div className="container py-4 py-md-5">
                <div className="row justify-content-center">
                    <div className="col-lg-6 col-md-8">
                        <div className="pro-card animate-in">
                            <div className="p-4 p-md-5">
                                <div className="text-center mb-4">
                                    <div className="icon-circle mx-auto mb-3" style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--sh-indigo)', width: '56px', height: '56px', fontSize: '1.4rem' }}>
                                        <i className="bi bi-shield-lock" />
                                    </div>
                                    <h5 className="fw-700" style={{ color: 'var(--sh-slate-800)' }}>Security Settings</h5>
                                    <p style={{ color: 'var(--sh-slate-500)', fontSize: '0.88rem' }}>Choose a strong password to keep your account safe</p>
                                </div>

                                {submitMsg.text && (
                                    <div className={`alert alert-${submitMsg.type} mb-4`} style={{ borderRadius: 'var(--sh-radius-sm)', border: 'none', background: submitMsg.type === 'success' ? 'rgba(16,185,129,0.08)' : 'rgba(244,63,94,0.08)', color: submitMsg.type === 'success' ? 'var(--sh-emerald)' : 'var(--sh-rose)' }}>
                                        <i className={`bi ${submitMsg.type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle'} me-2`} />
                                        {submitMsg.text}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} noValidate>
                                    {fields.map(field => (
                                        <div className="mb-4" key={field.name}>
                                            <label htmlFor={field.name} className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>
                                                <i className={`bi ${field.icon} me-2`} style={{ color: 'var(--sh-indigo)' }} />
                                                {field.label}
                                            </label>
                                            <input
                                                id={field.name}
                                                name={field.name}
                                                type="password"
                                                className={`${getInputClass(field.name)} pro-input`}
                                                placeholder={`Enter ${field.label.toLowerCase()}`}
                                                value={values[field.name]}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                disabled={isSubmitting}
                                            />
                                            {touched[field.name] && errors[field.name] && (
                                                <div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors[field.name]}</div>
                                            )}
                                            {touched[field.name] && !errors[field.name] && (
                                                <div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Looks good!</div>
                                            )}
                                        </div>
                                    ))}

                                    <div className="d-grid mt-4">
                                        <button type="submit" className="btn btn-gradient btn-lg fw-600" disabled={isSubmitting} style={{ borderRadius: '50px', padding: '0.7rem 1.5rem' }}>
                                            {isSubmitting ? 'Updating...' : 'Update Password'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ChangePassword;
