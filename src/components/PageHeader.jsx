const PageHeader = ({ title, subtitle, icon }) => {
    return (
        <div className="pro-page-header text-center mb-5 animate-in">
            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                {icon && (
                    <div className="mb-4 animate-float">
                        <span className="icon-circle-lg icon-circle">
                            <i className={`bi ${icon}`} />
                        </span>
                    </div>
                )}
                <h1
                    className="fw-800 mb-3 gradient-text"
                    style={{ fontSize: '2.5rem', letterSpacing: '-0.5px' }}
                >
                    {title}
                </h1>
                {subtitle && (
                    <p
                        className="mb-0 mx-auto"
                        style={{
                            maxWidth: '600px',
                            lineHeight: '1.7',
                            fontSize: '1.05rem',
                            color: 'var(--sh-slate-500)'
                        }}
                    >
                        {subtitle}
                    </p>
                )}
                <div
                    className="mx-auto mt-4"
                    style={{
                        width: '60px',
                        height: '4px',
                        background: 'var(--sh-gradient-primary)',
                        borderRadius: '2px'
                    }}
                />
            </div>
        </div>
    );
};

export default PageHeader;
