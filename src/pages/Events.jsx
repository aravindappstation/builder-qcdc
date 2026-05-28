// Image assets from Figma design
const imgCalendarIcon = "http://localhost:3845/assets/a2a5f7c214800b57b88e93b64d718172e5991e27.svg";
const imgClockIcon = "http://localhost:3845/assets/8afa704601ea1a4cd71bbb6507a4703911d747fb.svg";

// Event card image (Al-Dileela banner)
const imgEventBanner = "http://localhost:3845/assets/02f946b641f1046915a5b6bec06623eb2ece9a21.png";

function EventCard() {
    return (
        <div className="w-[508px] bg-white rounded-[24px] shadow-[0px_4px_40px_0px_rgba(0,0,0,0.06)] overflow-hidden">
            {/* Event Image */}
            <div className="w-full h-[220px] overflow-hidden relative bg-gradient-to-b from-[#e8f4f8] to-[#f0f8ff]">
                <img
                    alt="Al-Dileela Event"
                    className="w-full h-full object-cover"
                    src={imgEventBanner}
                />
                {/* Navigation arrows */}
                <button className="absolute left-[16px] top-1/2 -translate-y-1/2 w-[36px] h-[36px] bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors" aria-label="Previous">
                    <svg className="w-[16px] h-[16px] text-[#525252] rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
                <button className="absolute right-[16px] top-1/2 -translate-y-1/2 w-[36px] h-[36px] bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors" aria-label="Next">
                    <svg className="w-[16px] h-[16px] text-[#525252]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            {/* Event Details */}
            <div className="p-[24px]">
                <h3 className="text-[20px] font-medium text-black tracking-[-0.4px] mb-[8px]">
                    Al-Dileela – Your Career Navigator
                </h3>
                <div className="flex items-center gap-[6px] text-[14px] text-[#5d5b59] mb-[20px]">
                    <svg className="w-[14px] h-[14px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Online</span>
                </div>

                {/* Date and Time */}
                <div className="flex items-center gap-[32px] mb-[20px]">
                    <div className="flex items-center gap-[8px]">
                        <img alt="" className="w-[20px] h-[20px]" src={imgCalendarIcon} />
                        <div>
                            <p className="text-[12px] text-[#5d5b59] uppercase tracking-[0.3px]">Date</p>
                            <p className="text-[14px] font-medium text-black">01-APR-2026</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-[8px]">
                        <img alt="" className="w-[20px] h-[20px]" src={imgClockIcon} />
                        <div>
                            <p className="text-[12px] text-[#5d5b59] uppercase tracking-[0.3px]">Time</p>
                            <p className="text-[14px] font-medium text-black">03:00 PM</p>
                        </div>
                    </div>
                </div>

                {/* See Details Button */}
                <button className="w-full py-[12px] border border-[#e5e5e5] rounded-[24px] text-[14px] text-[#525252] hover:bg-[#f5f5f5] transition-colors">
                    See Details
                </button>
            </div>

            {/* Dot indicators */}
            <div className="flex items-center justify-center gap-[8px] pb-[20px]">
                <span className="w-[8px] h-[8px] rounded-full bg-[#525252]" />
                <span className="w-[6px] h-[6px] rounded-full bg-[#d4d4d4]" />
                <span className="w-[6px] h-[6px] rounded-full bg-[#d4d4d4]" />
            </div>
        </div>
    );
}

function EventListItem({ month, day, title, date, time }) {
    return (
        <div className="flex items-center gap-[24px] px-[14px] py-[16px] rounded-[44px]">
            {/* Date Badge */}
            <div className="w-[100px] h-[100px] rounded-[32px] overflow-hidden relative shrink-0 border-[0.5px] border-transparent shadow-[inset_0px_0px_4px_0px_#f4debc]">
                <div className="absolute inset-0 bg-white rounded-[32px]" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[102px] bg-[#c7b394] flex items-center justify-center pt-[12px] pb-[8px] px-[8px] drop-shadow-[0px_4px_30px_#dbc1a6]">
                    <span className="text-[18px] text-[#fafafa] uppercase text-center">{month}</span>
                </div>
                <div className="absolute top-[50%] left-1/2 -translate-x-1/2 translate-y-[-20%] text-[28px] text-[#171717] tracking-[-0.56px]">
                    {day}
                </div>
            </div>

            {/* Event Info */}
            <div className="flex flex-col gap-[16px] w-[280px]">
                <p className="text-[20px] text-black tracking-[-0.4px]">{title}</p>
                <div className="flex flex-col gap-[8px]">
                    <div className="flex items-center gap-[8px]">
                        <img alt="" className="w-[20px] h-[20px]" src={imgCalendarIcon} />
                        <span className="text-[16px] text-[#5d5b59] tracking-[0.32px]">{date}</span>
                    </div>
                    <div className="flex items-center gap-[8px]">
                        <img alt="" className="w-[20px] h-[20px]" src={imgClockIcon} />
                        <span className="text-[16px] text-[#5d5b59] tracking-[0.32px]">{time}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Events() {
    const weekEvents = [
        { month: "SEP", day: "24", title: "Get Ready – 3rd Edition", date: "Tuesday, Sep 26", time: "04:00pm - 06:00pm" },
        { month: "OCT", day: "14", title: "Career Counselors Hub 2026", date: "Tuesday, Oct 14", time: "07:30am - 02:00pm" },
        { month: "FEB", day: "01", title: "Little Employee", date: "Tuesday, Feb 01", time: "09:00am - 03:00pm" },
    ];

    return (
        <div className="relative w-full bg-[#faf6f2] overflow-hidden">
            {/* Main Content */}
            <div className="pt-[140px] px-[120px] pb-[80px]">
                {/* Section Label */}
                <p className="text-[14px] text-[#525252] uppercase tracking-[0.36px] mb-[24px]">
                    Latest Events
                </p>

                {/* Content Grid */}
                <div className="flex gap-[80px] items-start">
                    {/* Left Side - Event Card + Heading */}
                    <div className="flex flex-col gap-[60px]">
                        {/* Featured Event Card */}
                        <EventCard />

                        {/* Heading and CTA */}
                        <div className="max-w-[400px]">
                            <h2 className="text-[48px] font-bold text-[#171717] leading-[52px] tracking-[-1.5px] mb-[32px]">
                                Join our latest sessions and programs
                            </h2>
                            <button className="bg-[#8c1737] text-white text-[16px] font-medium px-[24px] py-[14px] rounded-[48px] hover:bg-[#7a1430] transition-colors">
                                View All Events
                            </button>
                        </div>
                    </div>

                    {/* Right Side - Events This Week */}
                    <div className="flex-1 max-w-[508px]">
                        <p className="text-[18px] text-[#525252] uppercase tracking-[0.36px] mb-[16px]">
                            Events on THIS WEEK
                        </p>

                        <div className="flex flex-col">
                            {weekEvents.map((event, index) => (
                                <div key={index}>
                                    <EventListItem
                                        month={event.month}
                                        day={event.day}
                                        title={event.title}
                                        date={event.date}
                                        time={event.time}
                                    />
                                    {index < weekEvents.length - 1 && (
                                        <div className="w-full h-px bg-[#e5e5e5] my-[4px]" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Navigation Arrows */}
                <div className="flex items-center justify-center gap-[16px] mt-[60px]">
                    <button className="w-[48px] h-[48px] rounded-full border border-[#e5e5e5] flex items-center justify-center hover:bg-[#f5f5f5] transition-colors" aria-label="Previous">
                        <svg className="w-[20px] h-[20px] text-[#525252] rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                    <button className="w-[48px] h-[48px] rounded-full border border-[#e5e5e5] flex items-center justify-center hover:bg-[#f5f5f5] transition-colors" aria-label="Next">
                        <svg className="w-[20px] h-[20px] text-[#525252]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Events
