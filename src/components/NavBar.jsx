/**
 * @param {{ variant: "dark" | "light" }} props
 * dark  — white text, semi-transparent glassmorphism (used over video/dark backgrounds)
 * light — dark text, solid #E7E7E8 pill (used over cream/light backgrounds)
 */
function NavBar({ variant = 'dark' }) {
    const isDark = variant === 'dark'

    const textCol   = isDark ? '#FAFAFA'  : '#262626'
    const iconCol   = isDark ? '#F5F5F5'  : '#262626'
    const navBg     = isDark ? 'rgba(231,231,232,0.20)' : '#E7E7E8'
    const navBorder = isDark ? 'rgba(164,164,168,0.20)' : 'rgba(164,164,168,0.10)'
    const divCol    = isDark ? 'rgba(164,164,168,0.40)' : 'rgba(164,164,168,0.10)'

    return (
        <nav
            className="flex items-center justify-between w-full"
            style={{ padding: '40px 56px 24px' }}
        >
            {/* Logo */}
            <div style={{ width: 245, height: 32, position: 'relative', flexShrink: 0 }}>
                <img
                    alt="QCDC"
                    src="/assets/logo-horizontal.svg"
                    className="w-full h-full object-contain object-left"
                    style={{ filter: isDark ? 'brightness(0) invert(1)' : 'none' }}
                />
            </div>

            {/* Nav links pill */}
            <div className="flex items-center" style={{ backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}>
                <div
                    className="flex items-center"
                    style={{
                        background: navBg,
                        border: `1px solid ${navBorder}`,
                        borderRadius: 44,
                        padding: '12px 16px 12px 8px',
                    }}
                >
                    {['About Us', 'Glossary', 'Our Services', 'Resources', 'Media Centre'].map((label) => (
                        <a
                            key={label}
                            href="#"
                            className="transition-opacity hover:opacity-70"
                            style={{
                                color: textCol,
                                fontSize: 14,
                                letterSpacing: '0.14px',
                                lineHeight: '20px',
                                textTransform: 'uppercase',
                                padding: '12px',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {label}
                        </a>
                    ))}

                    {/* Search divider + icon */}
                    <div style={{ width: 1, height: 43, background: divCol, margin: '0 4px' }} />
                    <button
                        aria-label="Search"
                        className="flex items-center justify-center"
                        style={{ width: 21, height: 20, padding: 8, borderRadius: 20 }}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <circle cx="10" cy="11" r="6" stroke={iconCol} />
                            <path d="M19 20L14.5 15.5" stroke={iconCol} strokeLinecap="round" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center" style={{ gap: 12 }}>
                <div
                    className="flex items-center"
                    style={{
                        height: 44,
                        padding: '12px',
                        gap: 12,
                        borderRadius: 96,
                        border: `1px solid ${navBorder}`,
                        background: navBg,
                        backdropFilter: 'blur(5px)',
                        WebkitBackdropFilter: 'blur(5px)',
                    }}
                >
                    {/* Accessibility */}
                    <button aria-label="Accessibility">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path
                                d="M8.04883 0.192383C9.98864 -0.193469 11.9999 0.00386606 13.8271 0.760742C15.6543 1.51761 17.2157 2.79992 18.3145 4.44434C19.4133 6.08883 20 8.02219 20 10C19.997 12.6512 18.9421 15.1927 17.0674 17.0674C15.1927 18.9421 12.6512 19.997 10 20C8.02219 20 6.08883 19.4133 4.44434 18.3145C2.79992 17.2157 1.51761 15.6543 0.760742 13.8271C0.00386606 11.9999 -0.193469 9.98864 0.192383 8.04883C0.578274 6.10914 1.53026 4.32716 2.92871 2.92871C4.32716 1.53026 6.10914 0.578274 8.04883 0.192383ZM10 1.42871C8.30483 1.42871 6.64779 1.93131 5.23828 2.87305C3.82875 3.81486 2.72981 5.15355 2.08105 6.71973C1.43233 8.28588 1.26308 10.0093 1.59375 11.6719C1.92448 13.3346 2.74072 14.8618 3.93945 16.0605C5.13819 17.2593 6.66543 18.0755 8.32812 18.4062C9.99075 18.7369 11.7141 18.5677 13.2803 17.9189C14.8464 17.2702 16.1851 16.1712 17.127 14.7617C18.0687 13.3522 18.5713 11.6952 18.5713 10C18.5687 7.72751 17.6645 5.54927 16.0576 3.94238C14.4507 2.33549 12.2725 1.4313 10 1.42871ZM14.375 8.75H11.25V10.459L13.667 14.6895L12.582 15.3096L10.2627 11.25H9.7373L7.41699 15.3096L6.33203 14.6895L8.75 10.459V8.75H5.625V7.5H14.375V8.75ZM10 4.375C10.6903 4.37507 11.25 4.93469 11.25 5.625C11.2499 6.31521 10.6902 6.87493 10 6.875C9.30971 6.875 8.75011 6.31526 8.75 5.625C8.75 4.93464 9.30964 4.375 10 4.375Z"
                                fill={iconCol}
                            />
                        </svg>
                    </button>

                    {/* Divider */}
                    <div style={{ width: 1, height: 43, background: divCol }} />

                    {/* Language */}
                    <button className="flex items-center" aria-label="Language">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path
                                d="M18.3307 9.99935C18.3307 14.6017 14.5998 18.3327 9.9974 18.3327M18.3307 9.99935C18.3307 5.39698 14.5998 1.66602 9.9974 1.66602M18.3307 9.99935H1.66406M9.9974 18.3327C5.39502 18.3327 1.66406 14.6017 1.66406 9.99935M9.9974 18.3327C12.0818 16.0507 13.2664 13.0893 13.3307 9.99935C13.2664 6.90938 12.0818 3.94798 9.9974 1.66602M9.9974 18.3327C7.913 16.0507 6.72844 13.0893 6.66406 9.99935C6.72844 6.90938 7.913 3.94798 9.9974 1.66602M1.66406 9.99935C1.66406 5.39698 5.39502 1.66602 9.9974 1.66602"
                                stroke={iconCol} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
                            />
                        </svg>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M11.06 6L8 9.05333L4.94 6L4 6.94L8 10.94L12 6.94L11.06 6Z" fill={iconCol} />
                        </svg>
                    </button>
                </div>

                {/* Get Started CTA */}
                <button
                    className="flex items-center justify-center transition-colors hover:bg-[#7a1430]"
                    style={{
                        height: 44,
                        padding: '12px 32px',
                        borderRadius: 48,
                        background: '#8C1737',
                    }}
                >
                    <span style={{
                        color: '#F9F9F8',
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: '0.14px',
                        lineHeight: '20px',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                    }}>
                        Get Started
                    </span>
                </button>
            </div>
        </nav>
    )
}

export default NavBar
