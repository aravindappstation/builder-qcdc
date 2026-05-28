import { useState, useEffect, useRef } from 'react'

const EVENTS = [
    {
        id: 1,
        day: '01',
        month: 'APR',
        title: 'Al-Dileela\nYour Career Navigator',
        time: '03:00 PM - 08:00 PM  •  Online',
        image: 'https://api.builder.io/api/v1/image/assets/TEMP/a0aec7389b59c267fe9e6cb147a75e605ac97963?width=608',
    },
    {
        id: 2,
        day: '28',
        month: 'DEC',
        title: 'My Career - My Future\nWinter Edition',
        time: 'Multaqa, Education City',
        image: 'https://api.builder.io/api/v1/image/assets/TEMP/260b60f939980939f52891448aed0408bca0d1ea?width=608',
    },
    {
        id: 3,
        day: '16',
        month: 'NOV',
        title: 'Work Integration Program\nfor People with Disabilities',
        time: 'Multaqa, Education City',
        image: 'https://api.builder.io/api/v1/image/assets/TEMP/260b60f939980939f52891448aed0408bca0d1ea?width=608',
    },
]

function UpcomingEventsCard() {
    const [current, setCurrent] = useState(0)
    const total = EVENTS.length

    const prev = () => setCurrent(i => (i - 1 + total) % total)
    const next = () => setCurrent(i => (i + 1) % total)

    const event = EVENTS[current]

    return (
        <div
            className="relative overflow-hidden"
            style={{
                width: 352, height: 410,
                borderRadius: 64,
                border: '1px solid rgba(255,255,255,0.20)',
                background: 'rgba(255,255,255,0.10)',
                backdropFilter: 'blur(25px)',
                WebkitBackdropFilter: 'blur(25px)',
            }}
        >
            {/* Header */}
            <div
                className="absolute top-0 left-0 right-0 flex items-center justify-center"
                style={{
                    height: 60,
                    borderRadius: '16px 16px 0 0',
                    background: 'rgba(250,250,250,0.20)',
                    boxShadow: '0 4px 60px 0 rgba(0,0,0,0.25)',
                    backdropFilter: 'blur(13.7px)',
                    WebkitBackdropFilter: 'blur(13.7px)',
                }}
            >
                <span style={{ color: '#FAFAFA', fontSize: 18, letterSpacing: '-0.126px', lineHeight: '22px', fontWeight: 400 }}>
                    Upcoming Events
                </span>
            </div>

            {/* Content */}
            <div
                className="absolute flex flex-col"
                style={{ top: 84, left: 24, width: 304, gap: 28 }}
            >
                {/* Event image */}
                <div style={{ height: 115, borderRadius: 24, overflow: 'hidden', position: 'relative' }}>
                    {EVENTS.map((ev, i) => (
                        <img
                            key={ev.id}
                            src={ev.image}
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover"
                            style={{ opacity: i === current ? 1 : 0, transition: 'opacity 0.4s ease' }}
                        />
                    ))}
                </div>

                {/* Divider */}
                <div style={{
                    height: 1.2,
                    background: 'linear-gradient(90deg, rgba(178,178,178,0) 0%, #E5E5E5 50.48%, rgba(127,127,127,0) 100%)',
                }} />

                {/* Event details */}
                <div className="flex items-start gap-3">
                    {/* Date badge */}
                    <div
                        className="flex flex-col items-center justify-center shrink-0"
                        style={{
                            width: 48, height: 48,
                            borderRadius: 8,
                            background: '#E5D4BA',
                            boxShadow: '0 0 3.429px 0 rgba(0,0,0,0.04)',
                        }}
                    >
                        <span style={{ color: '#130900', fontSize: 18, fontWeight: 700, lineHeight: '20.6px', letterSpacing: '-0.144px' }}>
                            {event.day}
                        </span>
                        <span style={{ color: '#130900', fontSize: 12, lineHeight: '13.7px', letterSpacing: '-0.06px', opacity: 0.9 }}>
                            {event.month}
                        </span>
                    </div>

                    {/* Info */}
                    <div className="flex flex-col" style={{ gap: 14, paddingTop: 2 }}>
                        <div style={{ color: '#FAFAFA', fontSize: 20, fontWeight: 700, lineHeight: '21px', letterSpacing: '-0.2px', whiteSpace: 'pre-line' }}>
                            {event.title}
                        </div>
                        <div style={{ color: '#D4D4D4', fontSize: 14, lineHeight: '20px', letterSpacing: '-0.16px' }}>
                            {event.time}
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div
                className="absolute flex items-center justify-center"
                style={{ bottom: 24, left: 0, right: 0, gap: 8 }}
            >
                <button
                    onClick={prev}
                    aria-label="Previous"
                    className="flex items-center justify-center"
                    style={{ padding: 8, opacity: 0.5 }}
                >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path fillRule="evenodd" clipRule="evenodd" d="M6.76991 8.74912H17.5021V11.2491H6.76991L10.886 15.3652L9.11826 17.133L1.98438 9.99912L9.11826 2.86523L10.886 4.633L6.76991 8.74912Z" fill="#999999" />
                    </svg>
                </button>

                <div className="flex items-center" style={{ gap: 10, padding: 8 }}>
                    {EVENTS.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrent(i)}
                            aria-label={`Slide ${i + 1}`}
                            style={{
                                width: i === current ? 12 : 8,
                                height: i === current ? 12 : 8,
                                borderRadius: '50%',
                                background: i === current ? '#FAFAFA' : 'rgba(153,153,153,0.5)',
                                border: 'none',
                                padding: 0,
                                transition: 'all 0.3s ease',
                            }}
                        />
                    ))}
                </div>

                <button onClick={next} aria-label="Next" className="flex items-center justify-center" style={{ padding: 8 }}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12.8989 11.2982H2.4375V8.70319H12.8989L8.88666 4.43065L10.6098 2.5957L17.5637 10.0007L10.6098 17.4057L8.88666 15.5707L12.8989 11.2982Z" fill="#FAFAFA" />
                    </svg>
                </button>
            </div>
        </div>
    )
}

function ScrollIndicator() {
    return (
        <div className="flex items-center" style={{ gap: 16 }}>
            {/* Circle button with dashed ring */}
            <div className="relative" style={{ width: 48, height: 48 }}>
                {/* Blurred backdrop circle */}
                <div
                    className="absolute inset-0 rounded-full"
                    style={{
                        background: 'rgba(243,243,240,0.10)',
                        boxShadow: '0 1.091px 16.364px 0 rgba(0,0,0,0.10)',
                        backdropFilter: 'blur(4px)',
                        WebkitBackdropFilter: 'blur(4px)',
                    }}
                />
                {/* Dashed outer ring */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 48 48" fill="none">
                    <circle
                        cx="24" cy="24" r="22.6"
                        stroke="white"
                        strokeWidth="1"
                        strokeDasharray="4.29 4.29"
                        transform="rotate(91.47 24 24)"
                    />
                </svg>
                {/* Down chevron */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path
                            d="M9.60324 14.8256L3.17467 8.39704C2.99351 8.21589 2.89175 7.97019 2.89175 7.71401C2.89175 7.45782 2.99351 7.21212 3.17467 7.03097C3.35582 6.84982 3.60152 6.74805 3.8577 6.74805C4.11389 6.74805 4.35959 6.84982 4.54074 7.03097L10.2855 12.7773L16.0318 7.03258C16.2079 6.85647 16.4461 6.75751 16.6948 6.75751C16.9435 6.75751 17.1816 6.85647 17.3578 7.03258C17.5339 7.20869 17.6329 7.44679 17.6329 7.69512C17.6329 7.94346 17.5339 8.18156 17.3578 8.35767L10.9693 14.8256C10.7931 15.0016 10.5543 15.1003 10.3055 15.1C10.0568 15.0997 9.81825 15.0004 9.60324 14.8256Z"
                            fill="white"
                        />
                    </svg>
                </div>
            </div>
            <span
                style={{
                    color: '#FAFAFA',
                    fontSize: 16,
                    letterSpacing: '0.14px',
                    lineHeight: '20px',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                }}
            >
                Scroll to continue
            </span>
        </div>
    )
}

function AnimatedCounter({ target, suffix }) {
    const [value, setValue] = useState(0)
    const ref = useRef(null)
    const started = useRef(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started.current) {
                    started.current = true
                    const duration = 1600
                    const startTime = performance.now()
                    const animate = (now) => {
                        const elapsed = now - startTime
                        const progress = Math.min(elapsed / duration, 1)
                        const eased = 1 - Math.pow(1 - progress, 3)
                        setValue(Math.round(eased * target))
                        if (progress < 1) requestAnimationFrame(animate)
                    }
                    requestAnimationFrame(animate)
                }
            },
            { threshold: 0.4 }
        )
        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [target])

    return (
        <span ref={ref} style={{ color: '#725B36', fontSize: 'clamp(36px,3.5vw,60px)', fontWeight: 700, letterSpacing: '-1.2px', lineHeight: 1 }}>
            {value}{suffix}
        </span>
    )
}

const STATS = [
    { label: 'Career touchpoints', target: 1, display: '1.1M+' },
    { label: 'Initiatives',        target: 11, suffix: '+' },
    { label: 'Feedback rate',      target: 91, suffix: '+' },
]

export default function Home() {
    return (
        <>
            {/* ── Hero Section ── */}
            <div className="relative w-full overflow-hidden" style={{ minHeight: '100vh', background: '#FAF6F2' }}>
                {/* Background video */}
                <div className="absolute inset-0">
                    <video
                        autoPlay muted loop playsInline
                        poster="/videos/qatar-flag-poster.png"
                        className="absolute w-full h-full object-cover"
                    >
                        <source src="/videos/qatar-flag.mp4" type="video/mp4" />
                    </video>

                    {/* Dark overlay matching Figma exactly */}
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                'linear-gradient(180deg, rgba(0,0,0,0.70) 5%, rgba(0,0,0,0.00) 100%), ' +
                                'radial-gradient(104.2% 139.92% at 46.82% 35.42%, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.80) 87.91%, rgba(0,0,0,0.48) 100%)',
                        }}
                    />
                </div>

                {/* Decorative logo emblem top-right */}
                <div
                    className="absolute pointer-events-none"
                    style={{ top: 120, right: 40, width: 355, height: 352, opacity: 0.12 }}
                >
                    <img alt="" className="w-full h-full object-contain" src="/assets/logo-emblem.svg" />
                </div>

                {/* Main title — top left */}
                <div
                    className="absolute z-10"
                    style={{ top: 212, left: 56, width: 587 }}
                >
                    <h1 style={{
                        color: '#FAFAFA',
                        fontSize: 60,
                        fontWeight: 700,
                        lineHeight: '65px',
                        letterSpacing: '-2.5px',
                        textTransform: 'uppercase',
                    }}>
                        Qatar Career<br />Development Centre
                    </h1>
                </div>

                {/* Tagline — right side */}
                <div
                    className="absolute z-10"
                    style={{ top: 549, right: 56, maxWidth: 586 }}
                >
                    <p style={{
                        color: '#FAFAFA',
                        fontSize: 38,
                        fontWeight: 400,
                        lineHeight: '50px',
                        letterSpacing: '-0.2px',
                    }}>
                        Empowering Qatar with career awareness and a mindset built for the future.
                    </p>
                </div>

                {/* Upcoming events card — bottom left */}
                <div className="absolute z-10" style={{ bottom: 56, left: 56 }}>
                    <UpcomingEventsCard />
                </div>

                {/* Scroll indicator — bottom right */}
                <div className="absolute z-10" style={{ bottom: 56, right: 56 }}>
                    <ScrollIndicator />
                </div>
            </div>

            {/* ── Stats Section ── */}
            <div
                className="w-full"
                style={{ background: '#FAF6F2', padding: '40px 0 60px' }}
            >
                <div
                    className="flex items-center justify-center mx-auto"
                    style={{ maxWidth: 768, gap: 0 }}
                >
                    {STATS.map((stat, i) => (
                        <div key={stat.label} className="flex items-center flex-1 justify-center">
                            {i > 0 && (
                                <div
                                    style={{
                                        width: 1,
                                        height: 83,
                                        background: 'linear-gradient(180deg, rgba(229,229,229,0) 0%, #7F7F7F 48.08%, rgba(180,180,180,0) 100%)',
                                        flexShrink: 0,
                                    }}
                                />
                            )}
                            <div className="flex flex-col items-center" style={{ gap: 12, padding: '0 32px' }}>
                                {stat.display ? (
                                    <span style={{ color: '#725B36', fontSize: 'clamp(36px,3.5vw,60px)', fontWeight: 700, letterSpacing: '-1.2px', lineHeight: 1 }}>
                                        {stat.display}
                                    </span>
                                ) : (
                                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                                )}
                                <span style={{ color: '#262626', fontSize: 18, letterSpacing: '-0.36px', lineHeight: '28px', textAlign: 'center' }}>
                                    {stat.label}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
