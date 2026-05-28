function Loader() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
            {/* Animated logo / brand mark */}
            <div className="relative mb-8">
                <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center animate-pulse">
                    <span className="text-4xl font-bold text-white animate-bounce">A</span>
                </div>
                {/* Orbiting ring */}
                <div className="absolute inset-0 w-20 h-20 rounded-2xl border-2 border-white/30 animate-spin-slow" />
            </div>

            {/* App name with fade-in */}
            <h1 className="text-3xl font-bold text-white mb-2 animate-fade-in">
                Anima App
            </h1>
            <p className="text-indigo-200 animate-fade-in-delay">Loading your experience...</p>

            {/* Progress dots */}
            <div className="flex gap-2 mt-8">
                <span className="w-3 h-3 bg-white/80 rounded-full animate-dot-1" />
                <span className="w-3 h-3 bg-white/80 rounded-full animate-dot-2" />
                <span className="w-3 h-3 bg-white/80 rounded-full animate-dot-3" />
            </div>
        </div>
    )
}

export default Loader
