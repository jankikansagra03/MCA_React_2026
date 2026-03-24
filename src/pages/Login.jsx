import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../components/AuthCard'
import { useAuth } from '../context/useAuth'
import { rules, useFormValidation } from '../validation/formValidation'

function LoginPage() {
    const navigate = useNavigate()
    const { user, login } = useAuth()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState('')

    const apiBaseUrl = 'http://localhost:5000'

    useEffect(() => {
        if (user) {
            navigate('/')
        }
    }, [user, navigate])

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, getInputClass } = useFormValidation({
        initialValues: {
            email: '',
            password: '',
            rememberMe: false,
        },
        validationRules: {
            email: [rules.required('Email is required'), rules.email()],
            password: [rules.required('Password is required'), rules.minLength(8)],
        },
        onSubmit: async (formValues) => {
            setIsSubmitting(true)
            setSubmitError('')

            try {
                const response = await fetch(`${apiBaseUrl}/api/auth/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        email: formValues.email,
                        password: formValues.password,
                    }),
                })

                const result = await response.json().catch(() => ({}))

                if (!response.ok) {
                    throw new Error(result.message || 'Login failed')
                }

                login(result.user)
                navigate('/')
            } catch (error) {
                setSubmitError(error.message || 'Unable to login')
            } finally {
                setIsSubmitting(false)
            }
        },
    })

    return (
        <AuthCard
            title="Welcome Back"
            subtitle="Please sign in to continue managing your account."
            icon="bi-box-arrow-in-right"
        >
            {submitError && (
                <div className="alert alert-danger alert-dismissible fade show mb-4 animate-in" role="alert" style={{ borderRadius: 'var(--sh-radius-sm)', border: 'none', background: 'rgba(244,63,94,0.08)', color: 'var(--sh-rose)' }}>
                    <i className="bi bi-exclamation-circle me-2"></i>
                    {submitError}
                    <button type="button" className="btn-close" onClick={() => setSubmitError('')}></button>
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
                <div className="mb-4">
                    <label htmlFor="email" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Email Address</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className={`${getInputClass('email')} pro-input`}
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={isSubmitting}
                    />
                    {touched.email && errors.email && (
                        <div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.email}</div>
                    )}
                    {touched.email && !errors.email && (
                        <div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Looks good!</div>
                    )}
                </div>

                <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        className={`${getInputClass('password')} pro-input`}
                        placeholder="Enter password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={isSubmitting}
                    />
                    {touched.password && errors.password && (
                        <div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.password}</div>
                    )}
                    {touched.password && !errors.password && (
                        <div className="valid-feedback d-block" style={{ fontSize: '0.82rem' }}>✓ Looks good!</div>
                    )}
                </div>

                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                    <div className="form-check">
                        <input
                            id="rememberMe"
                            name="rememberMe"
                            type="checkbox"
                            className="form-check-input"
                            checked={values.rememberMe}
                            onChange={handleChange}
                            disabled={isSubmitting}
                            style={{ accentColor: 'var(--sh-indigo)' }}
                        />
                        <label htmlFor="rememberMe" className="form-check-label" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-600)' }}>Remember me</label>
                    </div>
                    <Link to="/forgot-password" className="text-decoration-none fw-500" style={{ fontSize: '0.88rem', color: 'var(--sh-indigo)' }}>
                        Forgot Password?
                    </Link>
                </div>

                <div className="d-grid mb-4">
                    <button type="submit" className="btn btn-gradient btn-lg fw-600" disabled={isSubmitting} style={{ borderRadius: '50px', padding: '0.7rem 1.5rem' }}>
                        {isSubmitting ? 'Logging in...' : 'Login'}
                    </button>
                </div>

                <div className="text-center">
                    <span style={{ fontSize: '0.88rem', color: 'var(--sh-slate-500)' }}>Don&apos;t have an account? </span>
                    <Link to="/register" className="text-decoration-none fw-600" style={{ color: 'var(--sh-indigo)' }}>
                        Create account
                    </Link>
                </div>
            </form>
        </AuthCard>
    )
}

export default LoginPage
