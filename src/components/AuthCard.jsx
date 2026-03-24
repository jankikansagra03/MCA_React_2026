const AuthCard = ({ title, subtitle, children, columnClassName = 'col-md-9 col-lg-6', icon = 'bi-person-circle' }) => {
    return (
        <div
            className="py-5 py-lg-6"
            style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                background: 'linear-gradient(135deg, #f0f0ff 0%, #f5f0ff 50%, #fff0f5 100%)'
            }}
        >
            <div className="container">
                <div className="row justify-content-center">
                    <div className={columnClassName}>
                        <div
                            className="gradient-border-card animate-in"
                            style={{ background: 'rgba(255,255,255,0.95)' }}
                        >
                            <div className="p-4 p-md-5" style={{ paddingTop: '2.5rem' }}>
                                <div className="text-center mb-5">
                                    <div className="mb-3 animate-float">
                                        <span className="icon-circle" style={{ width: '56px', height: '56px' }}>
                                            <i className={`bi ${icon}`} style={{ fontSize: '1.3rem' }} />
                                        </span>
                                    </div>
                                    <h1
                                        className="fw-800 mb-3 gradient-text"
                                        style={{ fontSize: '1.75rem', letterSpacing: '-0.5px' }}
                                    >
                                        {title}
                                    </h1>
                                    {subtitle && (
                                        <p className="mb-0" style={{ fontSize: '0.93rem', lineHeight: '1.6', color: 'var(--sh-slate-500)' }}>
                                            {subtitle}
                                        </p>
                                    )}
                                </div>
                                {children}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthCard;
