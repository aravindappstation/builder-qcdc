function Publications() {
    const publications = [
        { id: 1, title: "Career Guide", year: "2020", color: "#e8e0d8" },
        { id: 2, title: "Career Guide", year: "2021", color: "#f5a623" },
        { id: 3, title: "Career Guide", year: "2022", color: "#e8c864" },
        { id: 4, title: "Career Guide", year: "2026", color: "#ffffff", featured: true },
        { id: 5, title: "Career Guide", year: "2023", color: "#d4382c" },
        { id: 6, title: "Career Guide", year: "2024", color: "#4a90d9" },
        { id: 7, title: "Career Guide", year: "2025", color: "#9b59b6" },
    ];

    return (
        <div className="relative w-full bg-[#faf6f2] overflow-hidden">
            {/* Main Content */}
            <div className="pt-[140px] px-[120px] pb-[80px]">
                {/* Header Section */}
                <div className="flex justify-between items-start mb-[60px]">
                    {/* Left - Title */}
                    <div>
                        <p className="text-[14px] text-[#8c1737] uppercase tracking-[0.36px] mb-[12px] font-medium">
                            Publications
                        </p>
                        <h1 className="text-[48px] font-bold text-[#171717] leading-[52px] tracking-[-1.5px] italic">
                            career development &<br />workforce trends
                        </h1>
                    </div>

                    {/* Right - Description + CTA */}
                    <div className="pt-[20px]">
                        <p className="text-[18px] text-[#525252] leading-[28px] mb-[20px] max-w-[300px]">
                            Research and insights to guide informed decisions.
                        </p>
                        <button className="bg-[#8c1737] text-white text-[16px] font-medium px-[24px] py-[12px] rounded-[48px] hover:bg-[#7a1430] transition-colors">
                            View All
                        </button>
                    </div>
                </div>

                {/* Publications Carousel */}
                <div className="relative">
                    {/* Carousel Track */}
                    <div className="flex items-end justify-center gap-[16px] py-[20px]">
                        {publications.map((pub, index) => {
                            const isFeatured = pub.featured;
                            const height = isFeatured ? "h-[380px]" : "h-[260px]";
                            const width = isFeatured ? "w-[280px]" : "w-[200px]";

                            return (
                                <div
                                    key={pub.id}
                                    className={`${width} ${height} rounded-[12px] overflow-hidden relative shrink-0 shadow-lg transition-all duration-300 hover:scale-105`}
                                    style={{ backgroundColor: pub.color }}
                                >
                                    {/* Publication cover placeholder */}
                                    <div className="absolute inset-0 flex flex-col items-center justify-center p-[16px]">
                                        <div className="text-center">
                                            <p className="text-[10px] uppercase tracking-[1px] text-[#525252] mb-[4px]">
                                                The Magazine of Qatar Career Development Centre
                                            </p>
                                            <h3 className={`${isFeatured ? 'text-[28px]' : 'text-[18px]'} font-bold text-[#171717] leading-tight`}>
                                                CAREER<span className="text-[#8c1737]">Guide</span>
                                            </h3>
                                        </div>
                                    </div>

                                    {/* Bottom barcode area for featured */}
                                    {isFeatured && (
                                        <div className="absolute bottom-[16px] left-[16px] right-[16px] flex items-center justify-between">
                                            <div className="flex gap-[1px]">
                                                {Array.from({ length: 20 }).map((_, i) => (
                                                    <div key={i} className="w-[2px] h-[20px] bg-black/60" style={{ height: `${12 + Math.random() * 12}px` }} />
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Featured publication info */}
                    <div className="flex items-center justify-center mt-[24px] gap-[16px]">
                        <div className="text-center">
                            <p className="text-[20px] font-medium text-[#171717]">Career Guide</p>
                            <p className="text-[14px] text-[#525252]">2026</p>
                        </div>
                        <button className="w-[32px] h-[32px] flex items-center justify-center text-[#525252] hover:text-[#171717] transition-colors" aria-label="Download">
                            <svg className="w-[20px] h-[20px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                        </button>
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex items-center justify-center gap-[16px] mt-[40px]">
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

export default Publications
