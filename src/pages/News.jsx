function NewsCard({ title, date, imageColor }) {
    return (
        <div className="w-[240px] shrink-0">
            {/* Image */}
            <div
                className="w-full h-[200px] rounded-[16px] overflow-hidden mb-[16px]"
                style={{ backgroundColor: imageColor }}
            >
                <div className="w-full h-full flex items-center justify-center opacity-40">
                    <svg className="w-[48px] h-[48px] text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>
            </div>

            {/* Content */}
            <div className="px-[4px]">
                <p className="text-[12px] text-[#8c1737] uppercase tracking-[0.5px] font-medium mb-[8px]">
                    News
                </p>
                <h3 className="text-[16px] font-medium text-[#171717] leading-[22px] mb-[12px] line-clamp-2">
                    {title}
                </h3>
                <p className="text-[14px] text-[#a3a3a3]">
                    {date}
                </p>
            </div>
        </div>
    );
}

function News() {
    const newsItems = [
        {
            id: 1,
            title: "QCDC and QFBA Forge Strategic Collaboration to Advance Career.",
            date: "8 FEB 2026",
            imageColor: "#d4c4b0",
        },
        {
            id: 2,
            title: "QCDC and QFBA Forge Strategic Collaboration to Advance Career",
            date: "8 FEB 2026",
            imageColor: "#b8c4b0",
        },
        {
            id: 3,
            title: "QCDC Holds Second Board Meeting to Discuss Strategic Future Steps",
            date: "8 Mar 2026",
            imageColor: "#c4b890",
        },
        {
            id: 4,
            title: "QCDC's EmpowerAbility Program Puts Youth with Disabilities",
            date: "8 Mar 2026",
            imageColor: "#c4a0a0",
        },
    ];

    return (
        <div className="relative w-full bg-[#faf6f2] overflow-hidden">
            {/* Main Content */}
            <div className="pt-[140px] px-[64px] pb-[80px]">
                {/* Header Section */}
                <div className="flex justify-between items-start mb-[60px] px-[56px]">
                    {/* Left - Title */}
                    <div>
                        <p className="text-[14px] text-[#8c1737] uppercase tracking-[0.36px] mb-[12px] font-medium">
                            Latest News
                        </p>
                        <h1 className="text-[48px] font-bold text-[#171717] leading-[52px] tracking-[-1.5px] italic">
                            Stay informed with the<br />latest updates
                        </h1>
                    </div>

                    {/* Right - Description + CTA */}
                    <div className="pt-[20px]">
                        <p className="text-[18px] text-[#525252] leading-[28px] mb-[20px] max-w-[300px]">
                            The latest from our programs, partnerships, and initiatives.
                        </p>
                        <button className="bg-[#8c1737] text-white text-[16px] font-medium px-[24px] py-[12px] rounded-[48px] hover:bg-[#7a1430] transition-colors">
                            View All
                        </button>
                    </div>
                </div>

                {/* News Cards Grid */}
                <div className="flex gap-[24px] px-[0px]">
                    {newsItems.map((item) => (
                        <NewsCard
                            key={item.id}
                            title={item.title}
                            date={item.date}
                            imageColor={item.imageColor}
                        />
                    ))}
                </div>

                {/* Bottom Navigation */}
                <div className="flex items-center justify-between mt-[60px] px-[0px]">
                    {/* Dot indicators */}
                    <div className="flex items-center gap-[8px]">
                        <span className="w-[24px] h-[4px] rounded-full bg-[#171717]" />
                        <span className="w-[8px] h-[4px] rounded-full bg-[#d4d4d4]" />
                        <span className="w-[8px] h-[4px] rounded-full bg-[#d4d4d4]" />
                        <span className="w-[8px] h-[4px] rounded-full bg-[#d4d4d4]" />
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex items-center gap-[12px]">
                        <button className="w-[40px] h-[40px] rounded-full border border-[#e5e5e5] flex items-center justify-center hover:bg-[#f5f5f5] transition-colors" aria-label="Previous">
                            <svg className="w-[16px] h-[16px] text-[#525252] rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                        <button className="w-[40px] h-[40px] rounded-full border border-[#e5e5e5] flex items-center justify-center hover:bg-[#f5f5f5] transition-colors" aria-label="Next">
                            <svg className="w-[16px] h-[16px] text-[#525252]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default News
