/**
 * Shared NavBar component
 * @param {Object} props
 * @param {"dark"|"light"} props.variant - "dark" for white text (over dark/video backgrounds), "light" for dark text (over cream backgrounds)
 */
function NavBar({ variant = "dark" }) {
    const isDark = variant === "dark";

    const textColor = isDark ? "text-[#fafafa]" : "text-[#525252]";
    const iconOpacity = isDark ? "" : "opacity-60";
    const dividerColor = isDark ? "bg-white/20" : "bg-[rgba(164,164,168,0.2)]";

    return (
        <nav className="flex items-center justify-between pt-[40px] pb-[24px] px-[56px] w-full">
            {/* Logo */}
            <div className="h-[32px] w-[245px] relative">
                <img
                    alt="QCDC Logo"
                    className="absolute inset-0 w-full h-full object-contain object-left"
                    src="/assets/logo-horizontal.svg"
                />
            </div>

            {/* Nav Links */}
            <div className="flex items-center">
                <div className="backdrop-blur-[10px] bg-[rgba(231,231,232,0.2)] border border-[rgba(164,164,168,0.2)] rounded-[44px] flex items-center pl-[8px] pr-[16px] py-[12px]">
                    <a href="#home" className={`px-[12px] py-[12px] text-[14px] ${textColor} uppercase tracking-[0.14px] leading-[20px] whitespace-nowrap hover:opacity-80 transition-opacity`}>
                        About Us
                    </a>
                    <a href="#" className={`px-[12px] py-[12px] text-[14px] ${textColor} uppercase tracking-[0.14px] leading-[20px] whitespace-nowrap hover:opacity-80 transition-opacity`}>
                        Glossary
                    </a>
                    <a href="#" className={`px-[12px] py-[12px] text-[14px] ${textColor} uppercase tracking-[0.14px] leading-[20px] whitespace-nowrap hover:opacity-80 transition-opacity`}>
                        Our Services
                    </a>
                    <a href="#" className={`px-[12px] py-[12px] text-[14px] ${textColor} uppercase tracking-[0.14px] leading-[20px] whitespace-nowrap hover:opacity-80 transition-opacity`}>
                        Resources
                    </a>
                    <a href="#" className={`px-[12px] py-[12px] text-[14px] ${textColor} uppercase tracking-[0.14px] leading-[20px] whitespace-nowrap hover:opacity-80 transition-opacity`}>
                        Media Centre
                    </a>
                    {/* Search divider + icon */}
                    <div className={`w-px h-[43px] ${dividerColor} mx-[4px]`} />
                    <button className="p-[8px]" aria-label="Search">
                        <img alt="" className={`w-[24px] h-[24px] ${iconOpacity}`} src="/assets/search-light.svg" />
                    </button>
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-[12px]">
                <div className="backdrop-blur-[5px] bg-[rgba(231,231,232,0.2)] border border-[rgba(164,164,168,0.2)] rounded-[96px] flex items-center gap-[16px] h-[44px] px-[12px]">
                    <button aria-label="Accessibility">
                        <img alt="" className={`w-[20px] h-[20px] ${iconOpacity}`} src="/assets/accessibility-alt.svg" />
                    </button>
                    <div className={`w-px h-[43px] ${dividerColor}`} />
                    <button className="flex items-center" aria-label="Language">
                        <img alt="" className={`w-[20px] h-[20px] ${iconOpacity}`} src="/assets/globe.svg" />
                        <div className="w-[16px] h-[16px] rotate-90">
                            <img alt="" className={`w-full h-full ${iconOpacity}`} src="/assets/chevron.svg" />
                        </div>
                    </button>
                </div>
                <button className="bg-[#8c1737] rounded-[48px] h-[44px] px-[32px] py-[12px] flex items-center justify-center hover:bg-[#7a1430] transition-colors">
                    <span className="text-[14px] font-bold text-[#f9f9f8] uppercase tracking-[0.14px] leading-[20px] whitespace-nowrap">
                        Get Started
                    </span>
                </button>
            </div>
        </nav>
    );
}

export default NavBar;
