function ServiceCard({ bgColor, title, description, imagePlaceholder }) {
    return (
        <div
            className="w-[378px] h-[484px] rounded-[24px] overflow-hidden relative flex flex-col justify-end p-[32px]"
            style={{ backgroundColor: bgColor }}
        >
            {/* Decorative circular element with person image */}
            <div className="absolute top-[40px] left-1/2 -translate-x-1/2 w-[300px] h-[300px]">
                {/* Outer decorative ring with text */}
                <div className="absolute inset-0 rounded-full border border-white/20" />
                <div className="absolute inset-[20px] rounded-full border border-white/10" />
                <div className="absolute inset-[40px] rounded-full bg-black/20 overflow-hidden">
                    {/* Person image placeholder */}
                    <div className="w-full h-full flex items-center justify-center">
                        <div className="text-white/40 text-[14px]">{imagePlaceholder}</div>
                    </div>
                </div>
                {/* Rotating text around circle */}
                <div className="absolute inset-[-10px] rounded-full opacity-30">
                    <svg className="w-full h-full animate-spin-slow" viewBox="0 0 320 320">
                        <defs>
                            <path id={`circlePath-${title}`} d="M 160, 160 m -140, 0 a 140,140 0 1,1 280,0 a 140,140 0 1,1 -280,0" />
                        </defs>
                        <text className="fill-white text-[11px] uppercase tracking-[4px]">
                            <textPath href={`#circlePath-${title}`}>
                                CAREER DEVELOPMENT • HUMAN CAPITAL • ACADEMIC DECISIONS • DISCOVER •
                            </textPath>
                        </text>
                    </svg>
                </div>
            </div>

            {/* Text content at bottom */}
            <div className="relative z-10 flex flex-col gap-[20px]">
                <div className="flex flex-col gap-[8px]">
                    <h3 className="text-[24px] font-bold text-[#fafafa] leading-[30px] tracking-[-0.48px]">
                        {title}
                    </h3>
                    <p className="text-[16px] text-[#f5f5f5] leading-[20px] w-[289px]">
                        {description}
                    </p>
                </div>
                <button className="border border-[#fafafa] rounded-[29px] h-[40px] w-[124px] flex items-center justify-center hover:bg-white/10 transition-colors">
                    <span className="text-[16px] text-[#fafafa] tracking-[0.14px]">Learn More</span>
                </button>
            </div>
        </div>
    );
}

function CareerGuidance() {
    const services = [
        {
            bgColor: "#8c1737",
            title: "Career Articles",
            description: "informative articles on career guidance and professional development",
            imagePlaceholder: "👩‍💼👨‍💼",
        },
        {
            bgColor: "#1a5c5c",
            title: "Career Advising System",
            description: "Provides solution that factors in Qatar's social and economic conditions",
            imagePlaceholder: "👩‍🎓",
        },
        {
            bgColor: "#f5f0eb",
            title: "Career Resource",
            description: "Access tools, insights, and guidance to support informed career decisions",
            imagePlaceholder: "👨‍💼",
            isDark: true,
        },
    ];

    return (
        <div className="relative w-full bg-[#faf6f2] overflow-hidden">
            {/* Main Content */}
            <div className="pt-[164px] px-[120px] pb-[80px]">
                <div className="flex gap-[40px] items-start">
                    {/* Left Side - Heading */}
                    <div className="w-[539px] shrink-0 pt-[206px]">
                        <p className="text-[14px] text-[#525252] uppercase tracking-[0.36px] mb-[120px]">
                            Career Guidance
                        </p>

                        <div>
                            <h2 className="text-[48px] font-bold text-[#171717] leading-[52px] tracking-[-1.5px] mb-[32px]">
                                Choose the right path with confidence
                            </h2>
                            <button className="bg-[#8c1737] text-white text-[16px] font-medium px-[24px] py-[14px] rounded-[48px] hover:bg-[#7a1430] transition-colors">
                                Guidance Now
                            </button>
                        </div>
                    </div>

                    {/* Right Side - Service Cards */}
                    <div className="flex gap-[24px]">
                        {services.map((service, index) => (
                            index < 2 ? (
                                <ServiceCard
                                    key={index}
                                    bgColor={service.bgColor}
                                    title={service.title}
                                    description={service.description}
                                    imagePlaceholder={service.imagePlaceholder}
                                />
                            ) : (
                                <div
                                    key={index}
                                    className="w-[378px] h-[484px] rounded-[24px] overflow-hidden relative flex flex-col justify-end p-[32px]"
                                    style={{ backgroundColor: service.bgColor }}
                                >
                                    {/* Decorative circular element */}
                                    <div className="absolute top-[40px] left-1/2 -translate-x-1/2 w-[300px] h-[300px]">
                                        <div className="absolute inset-0 rounded-full border border-[#c7b394]/30" />
                                        <div className="absolute inset-[20px] rounded-full border border-[#c7b394]/20" />
                                        <div className="absolute inset-[40px] rounded-full bg-[#e5d4ba]/30 overflow-hidden flex items-center justify-center">
                                            <div className="text-[#725b36]/40 text-[14px]">{service.imagePlaceholder}</div>
                                        </div>
                                        {/* Rotating text */}
                                        <div className="absolute inset-[-10px] rounded-full opacity-20">
                                            <svg className="w-full h-full animate-spin-slow" viewBox="0 0 320 320">
                                                <defs>
                                                    <path id="circlePath-resource" d="M 160, 160 m -140, 0 a 140,140 0 1,1 280,0 a 140,140 0 1,1 -280,0" />
                                                </defs>
                                                <text className="fill-[#725b36] text-[11px] uppercase tracking-[4px]">
                                                    <textPath href="#circlePath-resource">
                                                        CAREER DEVELOPMENT • HUMAN CAPITAL • ACADEMIC DECISIONS • DISCOVER •
                                                    </textPath>
                                                </text>
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Text content - dark text for light card */}
                                    <div className="relative z-10 flex flex-col gap-[20px]">
                                        <div className="flex flex-col gap-[8px]">
                                            <h3 className="text-[24px] font-bold text-[#171717] leading-[30px] tracking-[-0.48px]">
                                                {service.title}
                                            </h3>
                                            <p className="text-[16px] text-[#525252] leading-[20px] w-[289px]">
                                                {service.description}
                                            </p>
                                        </div>
                                        <button className="border border-[#171717] rounded-[29px] h-[40px] w-[124px] flex items-center justify-center hover:bg-black/5 transition-colors">
                                            <span className="text-[16px] text-[#171717] tracking-[0.14px]">Learn More</span>
                                        </button>
                                    </div>
                                </div>
                            )
                        ))}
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

export default CareerGuidance
