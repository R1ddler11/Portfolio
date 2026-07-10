export default function HeroSection() {
    return (
        // Hero section
        <section
            className="border-b border-gray-200 bg-[linear-gradient(#f3f4f6_1px,transparent_1px),linear-gradient(90deg,#f3f4f6_1px,transparent_1px)] bg-[size:44px_44px]"
            id="hero"
        >
            <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                    <p className="mb-5 inline-flex rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-semibold tracking-[0.24em] text-gray-600 uppercase shadow-sm">
                        Game Dev / Web Dev / Creative Tech
                    </p>
                    <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-black sm:text-6xl lg:text-7xl">
                        Nadhi Studio
                    </h1>
                    <p className="mt-5 text-xl font-medium text-gray-800">
                        Building clean web experiences and playful digital
                        worlds.
                    </p>
                    <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
                        A rough first portfolio for showcasing projects,
                        products, certificates, and future interactive
                        animations with a calm black-and-white visual system.
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <a
                            className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-gray-800"
                            href="#projects"
                        >
                            View Projects
                        </a>
                        <a
                            className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-black shadow-sm transition-colors hover:border-black"
                            href="#contact"
                        >
                            Contact Me
                        </a>
                    </div>
                </div>

                <div className="rounded-[2rem] border border-gray-200 bg-white p-5 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
                    <div className="rounded-[1.5rem] border border-gray-200 bg-gray-50 p-5">
                        <div className="mb-16 flex items-center gap-2">
                            <span className="h-3 w-3 rounded-full bg-black" />
                            <span className="h-3 w-3 rounded-full bg-gray-300" />
                            <span className="h-3 w-3 rounded-full bg-gray-200" />
                        </div>

                        <div className="space-y-4">
                            <div className="h-3 w-24 rounded-full bg-gray-300" />
                            <div className="h-10 w-4/5 rounded-lg bg-black" />
                            <div className="h-10 w-3/5 rounded-lg bg-gray-800" />
                            <div className="grid grid-cols-2 gap-3 pt-8">
                                <div className="h-28 rounded-2xl border border-gray-200 bg-white" />
                                <div className="h-28 rounded-2xl border border-gray-200 bg-white" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
