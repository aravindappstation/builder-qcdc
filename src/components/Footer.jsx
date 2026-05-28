function Footer() {
    return (
        <footer className="bg-[#0f0f0f] text-[#e5e5e5] relative overflow-hidden">
            {/* Main Footer Content */}
            <div className="max-w-[1920px] mx-auto px-[64px] pt-[64px] pb-[40px]">
                <div className="flex gap-[40px]">
                    {/* Left Navigation Columns */}
                    <div className="flex gap-[80px] flex-1">
                        {/* About Us */}
                        <div>
                            <h4 className="text-[14px] font-bold text-white mb-[16px]">About Us</h4>
                            <ul className="space-y-[12px]">
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">Who We Are</a></li>
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">Our Success Story</a></li>
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">Our Team</a></li>
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">FAQ's</a></li>
                            </ul>
                        </div>

                        {/* Discover QCDC */}
                        <div>
                            <h4 className="text-[14px] font-bold text-white mb-[16px]">Discover QCDC</h4>
                            <ul className="space-y-[12px]">
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">Programs</a></li>
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">Event Calendar</a></li>
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">Awareness Campaigns</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Center - Logo & Contact */}
                    <div className="flex flex-col items-center text-center w-[320px]">
                        {/* Logo */}
                        <div className="w-[120px] h-[120px] mb-[16px]">
                            <img
                                alt="QCDC Logo"
                                className="w-full h-full object-contain"
                                src="/assets/footer-logo.svg"
                            />
                        </div>

                        {/* Founded by */}
                        <div className="flex items-center gap-[16px] mb-[24px]">
                            <p className="text-[12px] text-[#a3a3a3]">Founded by<br />Qatar Foundation</p>
                            <div className="w-px h-[24px] bg-[#525252]" />
                            <p className="text-[12px] text-[#a3a3a3] text-right" dir="rtl">من تأسيس<br />مؤسسة قطر</p>
                        </div>

                        {/* Address */}
                        <p className="text-[12px] text-[#a3a3a3] leading-[18px] mb-[12px]">
                            QCDC offices located in 1st Floor at Multaqa Building<br />
                            Education City P.O. Box: 5825
                        </p>

                        {/* Contact */}
                        <p className="text-[12px] text-[#a3a3a3]">
                            +974 44546815 &nbsp;|&nbsp; qcdc@qf.org.qa
                        </p>
                    </div>

                    {/* Right Columns */}
                    <div className="flex gap-[80px] flex-1 justify-end">
                        {/* Glossary */}
                        <div>
                            <h4 className="text-[14px] font-bold text-white mb-[16px]">Glossary</h4>
                            <ul className="space-y-[12px]">
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">About Glossary</a></li>
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">Authors</a></li>
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">Effective Usage</a></li>
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h4 className="text-[14px] font-bold text-white mb-[16px]">Company</h4>
                            <ul className="space-y-[12px]">
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">Media Centre</a></li>
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">Advertise with Us</a></li>
                                <li><a href="#" className="text-[14px] text-[#a3a3a3] hover:text-white transition-colors">Contact Us</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Subscribe to Newsletters */}
                <div className="flex justify-end mt-[40px]">
                    <div>
                        <p className="text-[14px] font-bold text-white mb-[12px]">Subscribe to Newsletters</p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-[220px] h-[40px] bg-[#1a1a1a] border border-[#333] rounded-l-[8px] px-[16px] text-[14px] text-white placeholder-[#666] outline-none focus:border-[#8c1737] transition-colors"
                            />
                            <button className="h-[40px] px-[20px] bg-[#8c1737] rounded-r-[8px] text-[12px] font-bold text-white uppercase tracking-[0.5px] hover:bg-[#7a1430] transition-colors">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-[#262626] mt-[40px] mb-[24px]" />

                {/* Bottom Bar */}
                <div className="flex items-center justify-between">
                    {/* Left - Certification + Links */}
                    <div className="flex items-center gap-[24px]">
                        {/* MADA Certification Badge */}
                        <div className="w-[56px] h-[28px] bg-white rounded-[4px] flex items-center justify-center">
                            <span className="text-[8px] font-bold text-[#171717] leading-tight text-center">mada<br /><span className="text-[6px] text-[#8c1737]">Access<br />Certified</span></span>
                        </div>

                        <div className="flex items-center gap-[16px]">
                            <a href="#" className="text-[13px] text-[#a3a3a3] hover:text-white transition-colors">Terms and Conditions</a>
                            <div className="w-px h-[16px] bg-[#525252]" />
                            <a href="#" className="text-[13px] text-[#a3a3a3] hover:text-white transition-colors">Privacy and Policy</a>
                        </div>
                    </div>

                    {/* Center - Social Icons */}
                    <div className="flex items-center gap-[16px]">
                        {/* X (Twitter) */}
                        <a href="#" className="text-[#a3a3a3] hover:text-white transition-colors" aria-label="X">
                            <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                        </a>
                        {/* LinkedIn */}
                        <a href="#" className="text-[#a3a3a3] hover:text-white transition-colors" aria-label="LinkedIn">
                            <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                        </a>
                        {/* Facebook */}
                        <a href="#" className="text-[#a3a3a3] hover:text-white transition-colors" aria-label="Facebook">
                            <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                        </a>
                        {/* Instagram */}
                        <a href="#" className="text-[#a3a3a3] hover:text-white transition-colors" aria-label="Instagram">
                            <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                            </svg>
                        </a>
                        {/* YouTube */}
                        <a href="#" className="text-[#a3a3a3] hover:text-white transition-colors" aria-label="YouTube">
                            <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            </svg>
                        </a>
                    </div>

                    {/* Right - Copyright */}
                    <p className="text-[13px] text-[#a3a3a3]">
                        Qatar Career Development Centre © 2026
                    </p>
                </div>
            </div>

            {/* Decorative Bottom Element - Animated concentric circles */}
            <div className="relative w-full h-[320px] flex items-end justify-center overflow-hidden">
                {/* Outer ring - slow clockwise rotation */}
                <div className="absolute bottom-[-340px] w-[680px] h-[680px] animate-spin-slow">
                    <img alt="" className="w-full h-full" src="/assets/footer-ring-outer.svg" />
                </div>

                {/* Inner ring - counter-clockwise rotation */}
                <div className="absolute bottom-[-260px] w-[520px] h-[520px]" style={{ animation: 'spin 25s linear infinite reverse' }}>
                    <img alt="" className="w-full h-full" src="/assets/footer-ring-inner.svg" />
                </div>

                {/* Radial gradient overlay for fade effect */}
                <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center bottom, transparent 20%, #0a0a0a 70%)' }} />
            </div>
        </footer>
    )
}

export default Footer
