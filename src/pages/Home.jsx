function UpcomingEventsCard() {
    return (
        <div className="backdrop-blur-[25px] bg-white/10 border border-white/20 rounded-[64px] w-[352px] h-[410px] overflow-hidden relative">
            {/* Card Header */}
            <div className="absolute top-0 left-0 right-0 h-[60px] backdrop-blur-[14px] bg-[rgba(250,250,250,0.2)] rounded-t-[16px] flex items-center justify-center shadow-[0px_4px_60px_0px_rgba(0,0,0,0.25)]">
                <p className="text-[18px] font-bold text-[#fafafa] tracking-[-0.126px] leading-[22px]">
                    Upcoming Events
                </p>
            </div>

            {/* Card Content */}
            <div className="absolute top-[83px] left-1/2 -translate-x-1/2 w-[304px] flex flex-col gap-[28px]">
                {/* Event Image */}
                <div className="h-[115px] w-full rounded-[24px] overflow-hidden relative">
                    <img
                        alt="Event banner"
                        className="absolute inset-0 w-full h-full object-cover"
                        src="/assets/event-banner.png"
                    />
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-white/30" />

                {/* Event Details */}
                <div className="flex gap-[12px] items-start">
                    {/* Date Badge */}
                    <div className="bg-[#e5d4ba] rounded-[8px] w-[48px] h-[48px] flex flex-col items-center justify-center shadow-[0px_0px_3.429px_0px_rgba(0,0,0,0.04)] shrink-0">
                        <span className="text-[18px] font-bold text-[#130900] leading-[20px] tracking-[-0.144px]">01</span>
                        <span className="text-[12px] font-bold text-[#130900] leading-[14px] tracking-[-0.06px] opacity-90">APR</span>
                    </div>
                    {/* Event Info */}
                    <div className="flex flex-col gap-[14px] pt-[2px]">
                        <div className="leading-[21px] text-[20px] font-bold text-[#fafafa] tracking-[-0.2px]">
                            <p>Al-Dileela</p>
                            <p>Your Career Navigator</p>
                        </div>
                        <p className="text-[14px] text-[#d4d4d4] leading-[20px] tracking-[-0.16px]">
                            03:00 PM - 08:00 PM &nbsp;•&nbsp; Online
                        </p>
                    </div>
                </div>
            </div>

            {/* Slide Navigation */}
            <div className="absolute bottom-[24px] left-1/2 -translate-x-1/2 flex items-center gap-[8px]">
                <button className="p-[8px] opacity-50" aria-label="Previous slide">
                    <img alt="" className="w-[20px] h-[20px]" src="/assets/arrow-left.svg" />
                </button>
                <div className="flex items-center gap-[10px] p-[8px]">
                    <img alt="" className="w-[12px] h-[12px]" src="/assets/dot-active.svg" />
                    <img alt="" className="w-[8px] h-[8px]" src="/assets/dot-inactive.svg" />
                    <img alt="" className="w-[8px] h-[8px]" src="/assets/dot-inactive.svg" />
                </div>
                <button className="p-[8px]" aria-label="Next slide">
                    <img alt="" className="w-[20px] h-[20px]" src="/assets/arrow-right.svg" />
                </button>
            </div>
        </div>
    );
}

function Home() {
    return (
        <div className="relative w-full h-screen overflow-hidden bg-[#faf6f2]">
            {/* Background Video */}
            <div className="absolute inset-0 w-full h-full">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/videos/qatar-flag-poster.png"
                    className="absolute w-full h-full object-cover"
                >
                    {/* Place your qatar-flag.mp4 video in public/videos/ */}
                    <source src="/videos/qatar-flag.mp4" type="video/mp4" />
                </video>
                {/* Dark overlay for contrast */}
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Decorative Logo Emblem (top right area) */}
            <div className="absolute top-[120px] right-[40px] w-[355px] h-[352px] opacity-20 pointer-events-none">
                <img alt="" className="w-full h-full" src="/assets/logo-emblem.svg" />
            </div>

            {/* Grid Pattern Overlay (subtle) */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
                <img alt="" className="absolute w-full h-full object-cover" src="/assets/grid-vector1.svg" />
            </div>



            {/* Main Title - Top Left */}
            <div className="absolute top-[212px] left-[56px] w-[587px] z-10">
                <h1 className="text-[60px] font-bold text-[#fafafa] leading-[65px] tracking-[-2.5px] uppercase">
                    Qatar Career Development Centre
                </h1>
            </div>

            {/* Tagline - Right Side */}
            <div className="absolute top-[549px] left-[1206px] w-[586px] z-10">
                <p className="text-[38px] text-[#fafafa] leading-[50px] tracking-[-0.2px]">
                    Empowering Qatar with career awareness and a mindset built for the future.
                </p>
            </div>

            {/* Upcoming Events Card - Bottom Left */}
            <div className="absolute top-[614px] left-[56px] z-10">
                <UpcomingEventsCard />
            </div>

            {/* Scroll to Continue - Bottom Right */}
            <div className="absolute top-[976px] left-[1238px] flex items-center gap-[16px] z-10">
                <div className="relative w-[48px] h-[48px] backdrop-blur-[4px] bg-[rgba(243,243,240,0.1)] rounded-full shadow-[0px_1.091px_16.364px_0px_rgba(0,0,0,0.1)] overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-[20px] h-[20px] rotate-90">
                            <img alt="" className="w-full h-full" src="/assets/caret-right.svg" />
                        </div>
                    </div>
                    <img
                        alt=""
                        className="absolute inset-[0.32px] w-[47px] h-[47px] rotate-[91deg]"
                        src="/assets/ellipse-progress.png"
                    />
                </div>
                <p className="text-[16px] text-[#fafafa] uppercase tracking-[0.14px] leading-[20px] whitespace-nowrap">
                    Scroll to continue
                </p>
            </div>
        </div>
    );
}

export default Home
