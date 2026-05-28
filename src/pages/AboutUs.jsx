function AboutUs() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
                <div className="max-w-5xl mx-auto px-6 text-center">
                    <h1 className="text-5xl font-bold mb-4">About Us</h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                        We're a passionate team building products that make a difference.
                    </p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        We believe technology should empower people, not complicate their lives.
                        Our mission is to create intuitive, reliable software that helps teams
                        collaborate better and ship faster. Every feature we build starts with
                        a simple question: does this make someone's day easier?
                    </p>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Our Values</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Move Fast</h3>
                            <p className="text-gray-600">
                                We ship early, iterate often, and learn from real feedback rather than assumptions.
                            </p>
                        </div>
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">People First</h3>
                            <p className="text-gray-600">
                                Great products come from great teams. We invest in our people and trust them to do their best work.
                            </p>
                        </div>
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Stay Curious</h3>
                            <p className="text-gray-600">
                                We ask questions, challenge assumptions, and never stop learning from each other and our users.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Meet the Team</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { name: "Alex Johnson", role: "CEO & Co-founder", initials: "AJ" },
                            { name: "Sam Rivera", role: "CTO & Co-founder", initials: "SR" },
                            { name: "Jordan Lee", role: "Head of Design", initials: "JL" },
                        ].map((member) => (
                            <div key={member.name} className="text-center">
                                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <span className="text-2xl font-semibold text-gray-500">{member.initials}</span>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                                <p className="text-gray-500">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-6 bg-gray-900 text-white text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold mb-4">Want to work with us?</h2>
                    <p className="text-gray-300 mb-8">
                        We're always looking for talented people who share our values.
                    </p>
                    <a
                        href="mailto:hello@example.com"
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
                    >
                        Get in Touch
                    </a>
                </div>
            </section>
        </div>
    )
}

export default AboutUs
