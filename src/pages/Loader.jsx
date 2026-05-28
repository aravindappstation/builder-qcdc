import { useState, useEffect } from 'react'

function Loader() {
    const [phase, setPhase] = useState(0)
    const [fadeOut, setFadeOut] = useState(false)

    useEffect(() => {
        const t1 = setTimeout(() => setPhase(1), 400)
        const t2 = setTimeout(() => setPhase(2), 1100)
        const t3 = setTimeout(() => setPhase(3), 1800)
        const t4 = setTimeout(() => setFadeOut(true), 2600)
        return () => [t1, t2, t3, t4].forEach(clearTimeout)
    }, [])

    return (
        <div
            className="fixed inset-0 z-[100] bg-[#FAF6F2] overflow-hidden"
            style={{ opacity: fadeOut ? 0 : 1, transition: 'opacity 0.5s ease' }}
        >
            {/* Sky/clouds background image */}
            <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/b4f89c71096c94f59da8e6aeb09932458126b362?width=3840"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                style={{ opacity: 0.5, mixBlendMode: 'multiply' }}
            />

            {/* Radial gradient vignette — fades edges to cream */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        'radial-gradient(ellipse 55% 45% at 50% 50%, transparent 0%, #FAF6F2 80%)',
                }}
            />

            {/* Centre animation container */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative" style={{ width: 340, height: 340 }}>

                    {/* ── Phase 1: outer + middle + inner dashed circles ── */}
                    {/* Outer circle */}
                    <svg
                        className="absolute inset-0 w-full h-full"
                        style={{
                            opacity: phase >= 1 ? 1 : 0,
                            transform: phase >= 1 ? 'scale(1)' : 'scale(0.4)',
                            transition: 'opacity 0.7s ease, transform 0.7s ease',
                            animation: phase >= 1 ? 'spin 30s linear infinite' : 'none',
                        }}
                        viewBox="0 0 340 340" fill="none"
                    >
                        <circle cx="170" cy="170" r="169.5" stroke="#404040" strokeDasharray="5 5" />
                    </svg>

                    {/* Middle circle */}
                    <svg
                        className="absolute"
                        style={{
                            top: '50%', left: '50%',
                            width: 284, height: 284,
                            transform: phase >= 1
                                ? 'translate(-50%, -50%) scale(1)'
                                : 'translate(-50%, -50%) scale(0.4)',
                            opacity: phase >= 1 ? 1 : 0,
                            transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s',
                            animation: phase >= 1 ? 'spin 20s linear infinite reverse' : 'none',
                        }}
                        viewBox="0 0 284 284" fill="none"
                    >
                        <circle cx="142" cy="142" r="141.5" stroke="#404040" strokeDasharray="5 5" />
                    </svg>

                    {/* Inner circle */}
                    <svg
                        className="absolute"
                        style={{
                            top: '50%', left: '50%',
                            width: 148, height: 148,
                            transform: phase >= 1
                                ? 'translate(-50%, -50%) scale(1)'
                                : 'translate(-50%, -50%) scale(0.4)',
                            opacity: phase >= 1 ? 1 : 0,
                            transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
                        }}
                        viewBox="0 0 148 148" fill="none"
                    >
                        <circle cx="74" cy="74" r="73.5" stroke="#404040" strokeDasharray="5 5" />
                    </svg>

                    {/* Crosshair lines */}
                    <div
                        className="absolute inset-0"
                        style={{ opacity: phase >= 1 ? 0.15 : 0, transition: 'opacity 0.5s ease 0.15s' }}
                    >
                        {/* Horizontal */}
                        <div
                            className="absolute bg-[#404040]"
                            style={{ top: '50%', left: 0, right: 0, height: 1, transform: 'translateY(-50%)' }}
                        />
                        {/* Vertical */}
                        <div
                            className="absolute bg-[#404040]"
                            style={{ left: '50%', top: 0, bottom: 0, width: 1, transform: 'translateX(-50%)' }}
                        />
                    </div>

                    {/* ── Phase 2: QCDC Logo ── */}
                    <div
                        className="absolute"
                        style={{
                            top: '50%', left: '50%',
                            transform: phase >= 2
                                ? 'translate(-50%, -50%) scale(1)'
                                : 'translate(-50%, -50%) scale(0.5)',
                            opacity: phase >= 2 ? 1 : 0,
                            transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s',
                        }}
                    >
                        <img
                            src="https://api.builder.io/api/v1/image/assets/TEMP/10cc994c91529a5e6d7b09915487eb90166cedae?width=710"
                            alt="QCDC Logo"
                            style={{ width: 270, height: 268, objectFit: 'contain' }}
                        />
                    </div>

                    {/* ── Phase 3: Blue ring with sky preview ── */}
                    <div
                        className="absolute"
                        style={{
                            top: '50%', left: '50%',
                            transform: phase >= 3
                                ? 'translate(-50%, -50%) scale(1)'
                                : 'translate(-50%, -50%) scale(0.7)',
                            opacity: phase >= 3 ? 1 : 0,
                            transition: 'opacity 0.6s ease, transform 0.6s ease',
                            pointerEvents: 'none',
                        }}
                    >
                        {/* Outer blue ring */}
                        <div
                            style={{
                                width: 340, height: 340,
                                borderRadius: '50%',
                                border: '30px solid rgba(148,185,210,0.65)',
                                position: 'absolute',
                                top: 0, left: 0,
                            }}
                        />
                        {/* Inner circle with sky peek */}
                        <div
                            style={{
                                width: 280, height: 280,
                                borderRadius: '50%',
                                overflow: 'hidden',
                                position: 'absolute',
                                top: '50%', left: '50%',
                                transform: 'translate(-50%, -50%)',
                                background: 'rgba(148,185,210,0.35)',
                            }}
                        >
                            <img
                                src="https://api.builder.io/api/v1/image/assets/TEMP/b4f89c71096c94f59da8e6aeb09932458126b362?width=1280"
                                alt=""
                                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Loader
