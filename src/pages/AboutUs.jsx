import { useState } from 'react'

const SERVICES = [
  {
    title: 'Career Advising (Marshad)',
    description: 'Personalized guidance to help you explore options, set goals, and make confident career decisions',
    image: 'https://api.builder.io/api/v1/image/assets/TEMP/2752262544c0d9903aa73538b41d358d254f8112?width=960',
    bgElement: 'https://api.builder.io/api/v1/image/assets/TEMP/d1a76c5bfa09ac3280a06693497f35c07eae3119?width=1676',
  },
  {
    title: 'Job Shadowing',
    description: 'Observe professionals at work, gain real-world insights, and make informed career decisions confidently',
    image: 'https://api.builder.io/api/v1/image/assets/TEMP/9990107b8a089ddb62662953d339b43bc5550364?width=960',
    bgElement: 'https://api.builder.io/api/v1/image/assets/TEMP/463e38e8c8f1e1821eebe7f8128ae14332030a94?width=1676',
  },
  {
    title: 'Training and Education',
    description: 'Build essential skills through structured programs designed to prepare you for future career opportunities.',
    image: 'https://api.builder.io/api/v1/image/assets/TEMP/900e021a095e96e0628ceea58e9963707da16548?width=960',
    bgElement: 'https://api.builder.io/api/v1/image/assets/TEMP/4d93d6294c9e2f9e392836216a2fcafb528e8a55?width=1676',
  },
  {
    title: 'Inclusivity',
    description: 'Ensuring equal access to opportunities, empowering every individual to grow, succeed, and contribute meaningfully.',
    image: 'https://api.builder.io/api/v1/image/assets/TEMP/451378622cadcc820750e5b0cbbae30198e874f7?width=960',
    bgElement: 'https://api.builder.io/api/v1/image/assets/TEMP/8f701fc3f580b8ae7a4cc38de5673017640e9e30?width=1676',
  },
]

function PatternSidebar({ currentIndex }) {
  const lines = []
  const midY = 189

  for (let i = 0; i <= 57; i++) {
    const y = i * 9
    const dist = Math.abs(y - midY)
    const x = dist < 10 ? 42 : dist < 20 ? 36 : 32
    const sw = dist < 10 ? 2 : 1
    lines.push(<path key={i} d={`M${x} ${y}H0`} stroke="#A3A3A3" strokeWidth={sw} />)
  }

  return (
    <svg width="65" height="525" viewBox="0 0 65 525" fill="none" xmlns="http://www.w3.org/2000/svg">
      {lines}
      {/* Red arrow marker */}
      <path
        d="M50 190.5L65 197.66V180.34L50 187.5V190.5ZM0 190.5V189V187.5H51.5V189V190.5H0Z"
        fill="#8C1737"
      />
      {/* Bottom fade */}
      <rect x="37" y="380" width="145" height="41" transform="rotate(90 37 380)" fill="url(#patFadeB)" />
      {/* Top fade */}
      <rect x="-4" y="170" width="170" height="41" transform="rotate(-90 -4 170)" fill="url(#patFadeT)" />

      {/* "/04" static */}
      <text fill="#737373" fontFamily="-apple-system,Roboto,Helvetica,sans-serif" fontSize="16" letterSpacing="-0.32">
        <tspan x="16" y="16">/04</tspan>
      </text>

      {/* Animated counter number */}
      <g clipPath="url(#counterClip)">
        <text
          fill="#000000"
          fontFamily="-apple-system,Roboto,Helvetica,sans-serif"
          fontSize="16"
          letterSpacing="-0.32"
          style={{
            transition: 'transform 0.55s cubic-bezier(0.4,0,0.2,1)',
            transform: `translateY(-${currentIndex * 22}px)`,
          }}
        >
          <tspan x="0" y="16">01</tspan>
          <tspan x="0" y="38">02</tspan>
          <tspan x="0" y="60">03</tspan>
          <tspan x="0" y="82">04</tspan>
        </text>
      </g>

      <defs>
        <linearGradient id="patFadeB" x1="37" y1="400.5" x2="138.247" y2="402.773" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FAF6F2" stopOpacity="0" />
          <stop offset="1" stopColor="#FAF6F2" />
        </linearGradient>
        <linearGradient id="patFadeT" x1="-4" y1="190.5" x2="114.681" y2="193.623" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FAF6F2" stopOpacity="0" />
          <stop offset="1" stopColor="#FAF6F2" />
        </linearGradient>
        <clipPath id="counterClip">
          <rect width="18" height="17" transform="translate(0 2)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export default function AboutUs() {
  const [currentIdx, setCurrentIdx] = useState(0)

  const prev = () => setCurrentIdx(i => (i - 1 + SERVICES.length) % SERVICES.length)
  const next = () => setCurrentIdx(i => (i + 1) % SERVICES.length)

  return (
    <div style={{ background: '#FAF6F2', fontFamily: '-apple-system,Roboto,Helvetica,sans-serif' }}>

      {/* ── HERO SECTION ── */}
      <section className="relative overflow-hidden min-h-screen flex flex-col justify-center">
        {/* Radial bg accent */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 55% 55% at 50% 50%, transparent 0%, #FAF6F2 100%)',
          }}
        />
        <div className="relative z-10 max-w-[1680px] mx-auto w-full px-6 sm:px-10 lg:px-[120px] py-20">
          {/* 3-col grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-6 items-center mb-20">
            {/* Left */}
            <div className="flex flex-col gap-4 order-2 lg:order-1">
              <span
                className="uppercase text-sm font-normal"
                style={{ color: '#725B36', letterSpacing: '-0.32px', opacity: 0.9, lineHeight: '140%' }}
              >
                About us
              </span>
              <h1
                className="font-bold"
                style={{
                  color: '#404040',
                  fontSize: 'clamp(36px,2.8vw,52px)',
                  letterSpacing: '-2.5px',
                  lineHeight: '1.15',
                }}
              >
                Shaping Careers.<br />Strengthening Qatar
              </h1>
            </div>

            {/* Center logo */}
            <div className="flex justify-center order-1 lg:order-2">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/ac9b33e57112cb4f0bd8632db19456d214e27f53?width=710"
                alt="Qatar Career Development Centre"
                className="object-contain"
                style={{ width: 'clamp(220px,25vw,355px)', height: 'clamp(220px,25vw,352px)' }}
              />
            </div>

            {/* Right */}
            <div className="flex flex-col gap-8 order-3">
              <p
                className="leading-[1.35] font-normal"
                style={{
                  color: '#404040',
                  fontSize: 'clamp(18px,1.6vw,30px)',
                  letterSpacing: '-0.2px',
                }}
              >
                Drive career awareness through programs enabling informed, future-ready decisions.
              </p>
              <button
                className="self-start rounded-full border text-base font-normal transition-all hover:bg-[#8C1737] hover:text-white"
                style={{
                  color: '#8C1737',
                  borderColor: '#8C1737',
                  padding: '10px 16px',
                  letterSpacing: '0.14px',
                  lineHeight: '20px',
                }}
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-0">
            {[
              { value: 15, suffix: 'M+', label: 'Career touchpoints', display: '1.5M+' },
              { value: 28, suffix: '+', label: 'Initiatives' },
              { value: 91, suffix: '+', label: 'Feedback rate' },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center sm:flex-1 justify-center">
                {i > 0 && (
                  <div
                    className="hidden sm:block w-px mr-0 flex-shrink-0"
                    style={{
                      height: '83px',
                      background:
                        'linear-gradient(180deg,rgba(229,229,229,0) 0%,#7F7F7F 48.08%,rgba(180,180,180,0) 100%)',
                    }}
                  />
                )}
                <div className="flex flex-col items-center gap-3 px-8">
                  <span
                    className="font-bold leading-none tabular-nums"
                    style={{ color: '#725B36', fontSize: 'clamp(40px,3.5vw,60px)', letterSpacing: '-1.2px' }}
                  >
                    {stat.display || `${stat.value}${stat.suffix}`}
                  </span>
                  <span style={{ color: '#262626', fontSize: '18px', letterSpacing: '-0.36px', lineHeight: '28px' }}>
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES SECTION ── */}
      <section className="relative bg-[#FAF6F2] overflow-hidden py-16 lg:py-20">
        <div className="max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-[120px]">

          {/* Section header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12 lg:mb-20">
            <div>
              <span
                className="block uppercase font-medium mb-3"
                style={{ color: '#725B36', fontSize: '16px', letterSpacing: '-0.32px', lineHeight: '140%', opacity: 0.9 }}
              >
                Our Services
              </span>
              <h2
                className="font-bold leading-[1.09] max-w-[403px]"
                style={{ color: '#404040', fontSize: 'clamp(28px,2.5vw,44px)', letterSpacing: '-2.5px' }}
              >
                From career exploration to skill-building
              </h2>
            </div>
            <p
              className="max-w-[356px] leading-6"
              style={{ color: '#3C4144', fontSize: 'clamp(16px,1.1vw,20px)' }}
            >
              We provide the guidance and resources to move forward with confidence
            </p>
          </div>

          {/* Carousel layout */}
          <div className="relative flex flex-col lg:flex-row items-center gap-10 lg:gap-0">

            {/* ─ Left panel (desktop): pattern + service name ─ */}
            <div
              className="hidden lg:flex items-center gap-4 flex-shrink-0"
              style={{ width: '420px', alignSelf: 'center' }}
            >
              {/* Pattern sidebar: clip 374px, shift -2px so arrow (at SVG y=189) centers in clip */}
              <div style={{ overflow: 'hidden', height: '374px', flexShrink: 0 }}>
                <div style={{ marginTop: '-2px' }}>
                  <PatternSidebar currentIndex={currentIdx} />
                </div>
              </div>

              {/* Service name scroller */}
              <div style={{ overflow: 'hidden', height: '50px', display: 'flex', alignItems: 'center', flex: 1 }}>
                <div
                  style={{
                    transform: `translateY(-${currentIdx * 50}px)`,
                    transition: 'transform 0.6s cubic-bezier(0.4,0,0.2,1)',
                  }}
                >
                  {SERVICES.map((svc, i) => (
                    <div
                      key={i}
                      style={{
                        height: '50px',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <span
                        style={{
                          color: '#404040',
                          fontSize: 'clamp(18px,1.7vw,32px)',
                          letterSpacing: '-2.5px',
                          fontWeight: 400,
                          lineHeight: 1.1,
                          whiteSpace: 'nowrap',
                          opacity: i === currentIdx ? 1 : 0.3,
                          transition: 'opacity 0.5s ease',
                        }}
                      >
                        {svc.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ─ Center: circular image ─ */}
            <div className="flex-1 flex justify-center items-center">
              <div className="relative" style={{ width: 'clamp(300px,28vw,370px)', height: 'clamp(300px,28vw,374px)' }}>
                {/* Background element (circular text ring, fades per slide) */}
                {SERVICES.map((svc, i) => (
                  <img
                    key={i}
                    src={svc.bgElement}
                    alt=""
                    aria-hidden="true"
                    className="absolute pointer-events-none select-none"
                    style={{
                      width: '130%',
                      height: '130%',
                      top: '-15%',
                      left: '-15%',
                      objectFit: 'contain',
                      opacity: i === currentIdx ? 0.28 : 0,
                      transition: 'opacity 0.7s ease',
                    }}
                  />
                ))}

                {/* Compass arrow – top */}
                <div className="absolute z-10" style={{ top: '-18px', left: '50%', transform: 'translateX(-50%)' }}>
                  <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
                    <path d="M7 0L14 18H0L7 0Z" fill="#725B36" fillOpacity="0.5" />
                  </svg>
                </div>
                {/* Compass arrow – bottom */}
                <div className="absolute z-10" style={{ bottom: '-18px', left: '50%', transform: 'translateX(-50%)' }}>
                  <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
                    <path d="M7 18L0 0H14L7 18Z" fill="#725B36" fillOpacity="0.5" />
                  </svg>
                </div>
                {/* Compass arrow – left */}
                <div className="absolute z-10" style={{ left: '-18px', top: '50%', transform: 'translateY(-50%)' }}>
                  <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
                    <path d="M0 7L18 0V14L0 7Z" fill="#725B36" fillOpacity="0.5" />
                  </svg>
                </div>
                {/* Compass arrow – right */}
                <div className="absolute z-10" style={{ right: '-18px', top: '50%', transform: 'translateY(-50%)' }}>
                  <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
                    <path d="M18 7L0 0V14L18 7Z" fill="#725B36" fillOpacity="0.5" />
                  </svg>
                </div>

                {/* Dashed outer ring */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{ border: '1px dashed rgba(163,163,163,0.5)' }}
                />

                {/* Photo circle */}
                <div className="absolute inset-3 rounded-full overflow-hidden">
                  {SERVICES.map((svc, i) => (
                    <img
                      key={i}
                      src={svc.image}
                      alt={svc.title}
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{
                        opacity: i === currentIdx ? 1 : 0,
                        transition: 'opacity 0.65s ease',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* ─ Right panel: description ─ */}
            <div
              className="flex-shrink-0 w-full lg:w-[380px]"
            >
              {/* Mobile: counter + title */}
              <div className="lg:hidden mb-4">
                <span style={{ color: '#8C1737', fontSize: '14px', fontWeight: 700 }}>
                  {String(currentIdx + 1).padStart(2, '0')}/{String(SERVICES.length).padStart(2, '0')}
                </span>
                <p
                  className="mt-1 font-normal"
                  style={{ color: '#404040', fontSize: '22px', letterSpacing: '-2.5px' }}
                >
                  {SERVICES[currentIdx].title}
                </p>
              </div>

              {/* Description crossfade */}
              <div style={{ position: 'relative', minHeight: '170px' }}>
                {SERVICES.map((svc, i) => (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px',
                      opacity: i === currentIdx ? 1 : 0,
                      transition: 'opacity 0.55s ease',
                      pointerEvents: i === currentIdx ? 'auto' : 'none',
                    }}
                  >
                    <p
                      style={{
                        color: '#3C4144',
                        fontSize: 'clamp(16px,1.1vw,20px)',
                        letterSpacing: '-0.18px',
                        lineHeight: '1.5',
                      }}
                    >
                      {svc.description}
                    </p>
                    <button
                      className="self-start rounded-full border text-base font-normal transition-all hover:bg-[#8C1737] hover:text-white"
                      style={{
                        color: '#8C1737',
                        borderColor: '#8C1737',
                        padding: '10px 16px',
                        letterSpacing: '0.14px',
                        lineHeight: '20px',
                      }}
                    >
                      Learn More
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation arrows */}
          <div className="flex justify-center gap-4 mt-14 lg:mt-20">
            <button
              onClick={prev}
              aria-label="Previous service"
              className="flex items-center justify-center rounded-full transition-opacity"
              style={{
                width: 48,
                height: 48,
                border: '1px solid #E6E6E6',
                background: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(4px)',
                opacity: currentIdx === 0 ? 0.5 : 1,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5.58431 9.33626L11.8343 3.08626C12.0104 2.91014 12.2493 2.8112 12.4984 2.8112C12.7474 2.8112 12.9863 2.91014 13.1624 3.08626C13.3386 3.26239 13.4375 3.50126 13.4375 3.75033C13.4375 3.9994 13.3386 4.23827 13.1624 4.41439L7.57572 9.99955L13.1609 15.5863C13.3371 15.7624 13.4359 16.0006 13.4359 16.2503C13.4359 16.5 13.3371 16.7382 13.1609 16.9144C12.9848 17.0905 12.7459 17.1895 12.4968 17.1895C12.2477 17.1895 12.0089 17.0905 11.8328 16.9144L5.58275 10.6644C5.49545 10.5772 5.42623 10.4736 5.37904 10.3596C5.33186 10.2456 5.30765 10.1234 5.30779 10C5.30794 9.87661 5.33244 9.75447 5.37989 9.64057C5.42734 9.52667 5.49681 9.42326 5.58431 9.33626Z" fill="#0B1215" />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Next service"
              className="flex items-center justify-center rounded-full transition-opacity hover:opacity-80"
              style={{
                width: 48,
                height: 48,
                border: '1px solid #E6E6E6',
                background: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(4px)',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M14.4157 10.6637L8.16569 16.9137C7.98957 17.0899 7.7507 17.1888 7.50163 17.1888C7.25255 17.1888 7.01368 17.0899 6.83756 16.9137C6.66144 16.7376 6.5625 16.4987 6.5625 16.2497C6.5625 16.0006 6.66144 15.7617 6.83756 15.5856L12.4243 10.0005L6.83913 4.41374C6.75192 4.32653 6.68274 4.223 6.63555 4.10906C6.58835 3.99512 6.56406 3.873 6.56406 3.74967C6.56406 3.62635 6.58835 3.50422 6.63555 3.39028C6.68274 3.27634 6.75192 3.17282 6.83913 3.08561C6.92633 2.9984 7.02986 2.92923 7.1438 2.88203C7.25774 2.83484 7.37986 2.81055 7.50319 2.81055C7.62652 2.81055 7.74864 2.83484 7.86258 2.88203C7.97652 2.92923 8.08005 2.9984 8.16725 3.08561L14.4173 9.33561C14.5045 9.42281 14.5738 9.52639 14.621 9.6404C14.6681 9.75441 14.6924 9.87661 14.6922 10C14.6921 10.1234 14.6676 10.2455 14.6201 10.3594C14.5727 10.4733 14.5032 10.5767 14.4157 10.6637Z" fill="#0B1215" />
              </svg>
            </button>
          </div>

        </div>
      </section>
    </div>
  )
}
