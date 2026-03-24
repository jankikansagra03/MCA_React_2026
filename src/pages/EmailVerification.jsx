import { Link, useSearchParams } from 'react-router-dom';

const EmailVerification = () => {
    const [searchParams] = useSearchParams();
    const status = searchParams.get('status') || 'success';

    const isSuccess = status === 'success';

    return (
        <div
            style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #f0f0ff 0%, #f5f0ff 50%, #fff0f5 100%)'
            }}
        >
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-8 col-lg-5">
                        <div className="gradient-border-card text-center animate-in" style={{ background: 'rgba(255,255,255,0.95)' }}>
                            <div className="p-5">
                                <div className="mb-4 animate-float">
                                    <span
                                        className="icon-circle-lg icon-circle"
                                        style={{
                                            background: isSuccess
                                                ? 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(16,185,129,0.15))'
                                                : 'linear-gradient(135deg, rgba(244,63,94,0.1), rgba(244,63,94,0.15))',
                                            color: isSuccess ? 'var(--sh-emerald)' : 'var(--sh-rose)'
                                        }}
                                    >
                                        <i className={`bi ${isSuccess ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}`} style={{ fontSize: '2.5rem' }} />
                                    </span>
                                </div>
                                <h2 className="fw-800 mb-3" style={{ color: isSuccess ? 'var(--sh-emerald)' : 'var(--sh-rose)', fontSize: '1.5rem' }}>
                                    {isSuccess ? 'Email Verified!' : 'Verification Failed'}
                                </h2>
                                <p className="mb-4" style={{ color: 'var(--sh-slate-500)', lineHeight: '1.7', fontSize: '0.95rem' }}>
                                    {isSuccess
                                        ? 'Your email has been successfully verified. You can now login to your account.'
                                        : 'The verification link is invalid or has expired. Please request a new verification email.'
                                    }
                                </p>
                                <Link
                                    to={isSuccess ? '/login' : '/register'}
                                    className="btn btn-gradient px-5"
                                    style={{ borderRadius: '50px' }}
                                >
                                    {isSuccess ? 'Login Now' : 'Register Again'}
                                    <i className="bi bi-arrow-right ms-2" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmailVerification;
