const signals = [
    ['01', 'Game Feel', 'Prototype movement, feedback, and tiny moments.'],
    ['02', 'Web Structure', 'React layouts, routes, and content systems.'],
    ['03', 'Motion Layer', 'Small animation choices that guide the story.'],
];

const timeline = ['Idea', 'Prototype', 'Polish', 'Ship'];

export default function HeroStudioPreview({
    name = 'Alfarez',
    tagline = 'Student, game developer, and creative web builder.',
}) {
    return (
        // Hero visual - creative studio preview
        <div className="relative w-full max-w-[540px]">
            <div className="pointer-events-none absolute -inset-6 -z-10 bg-[radial-gradient(circle_at_50%_35%,rgba(0,0,0,0.12),transparent_64%)] blur-2xl" />

            <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white/90 shadow-[0_24px_80px_rgba(15,23,42,0.09)] backdrop-blur">
                <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
                    <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-black" />
                        <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
                        <span className="h-2.5 w-2.5 rounded-full bg-neutral-200" />
                    </div>
                    <span className="text-xs tracking-[0.24em] text-neutral-500 uppercase">
                        Studio 01
                    </span>
                </div>

                <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="relative min-h-[360px] overflow-hidden bg-black text-white">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:36px_36px] opacity-45" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_42%_28%,rgba(255,255,255,0.2),transparent_34%),linear-gradient(180deg,transparent,rgba(0,0,0,0.72))]" />

                        <div className="absolute right-6 bottom-8 h-44 w-44 border border-white/20 bg-black/30 p-5 shadow-2xl backdrop-blur-sm">
                            <div className="grid h-full grid-cols-4 grid-rows-4 gap-2">
                                <span className="col-span-2 row-span-2 bg-white" />
                                <span className="col-span-2 border border-white/25" />
                                <span className="border border-white/25" />
                                <span className="bg-white/35" />
                                <span className="col-span-3 bg-white/15" />
                                <span className="border border-white/25" />
                                <span className="col-span-2 bg-white/25" />
                                <span className="bg-white/55" />
                            </div>
                        </div>

                        <div className="absolute top-20 right-10 h-px w-36 bg-white/25" />
                        <div className="absolute top-20 right-10 h-24 w-px bg-white/25" />
                        <div className="relative z-10 flex min-h-[360px] flex-col justify-between p-6">
                            <div>
                                <p className="text-xs tracking-[0.32em] text-white/50 uppercase">
                                    Current Build
                                </p>
                                <h2 className="mt-4 max-w-full text-3xl leading-none font-bold tracking-tight whitespace-nowrap sm:text-4xl lg:text-[2rem] xl:text-4xl">
                                    {name}
                                </h2>
                            </div>

                            <div className="max-w-[16rem]">
                                <p className="text-sm leading-6 text-white/72">
                                    {tagline}
                                </p>
                                <div className="mt-5 h-px w-full bg-white/20" />
                                <p className="mt-4 text-xs tracking-[0.24em] text-white/45 uppercase">
                                    Code / Motion / Game Dev
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-neutral-200 bg-white lg:border-t-0 lg:border-l">
                        <div className="border-b border-neutral-200 p-5">
                            <p className="text-xs tracking-[0.24em] text-neutral-500 uppercase">
                                Build Signals
                            </p>
                            <p className="mt-3 text-sm leading-6 text-neutral-600">
                                A small snapshot of how the work moves from
                                idea, to interaction, to something people can
                                actually use.
                            </p>
                        </div>

                        <div className="divide-y divide-neutral-200">
                            {signals.map(([number, title, description]) => (
                                <div
                                    className="grid grid-cols-[2.5rem_1fr] gap-3 p-5"
                                    key={title}
                                >
                                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 text-xs font-semibold text-neutral-500">
                                        {number}
                                    </span>
                                    <div>
                                        <h3 className="text-sm font-semibold text-black">
                                            {title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-6 text-neutral-600">
                                            {description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 border-t border-neutral-200 sm:grid-cols-4">
                    {timeline.map((step, index) => (
                        <div
                            className="border-b border-neutral-200 p-4 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0"
                            key={step}
                        >
                            <p className="text-[0.65rem] tracking-[0.22em] text-neutral-400 uppercase">
                                0{index + 1}
                            </p>
                            <p className="mt-1 text-sm font-semibold text-black">
                                {step}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
