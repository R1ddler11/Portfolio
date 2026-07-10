import SectionHeading from './SectionHeading';

const focusItems = ['Game systems', 'React interfaces', 'Creative tools'];

export default function AboutSection() {
    return (
        // About Me section
        <section
            className="border-b border-gray-200 bg-white px-5 py-20 sm:px-8"
            id="about"
        >
            <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
                <div className="aspect-square max-w-sm rounded-[2rem] border border-gray-200 bg-gray-50 p-4 shadow-sm">
                    <div className="flex h-full items-center justify-center rounded-[1.5rem] border border-dashed border-gray-300 bg-white text-center text-sm font-medium text-gray-500">
                        Profile Image Placeholder
                    </div>
                </div>

                <div>
                    <SectionHeading
                        description="I like turning ideas into interactive work, from clean websites to game-inspired systems and small creative technology experiments."
                        eyebrow="About Me"
                        title="A developer profile with a creative edge."
                    />

                    <div className="grid gap-4 sm:grid-cols-3">
                        {focusItems.map((item) => (
                            <div
                                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                                key={item}
                            >
                                <p className="text-sm font-semibold text-black">
                                    {item}
                                </p>
                                <p className="mt-3 text-sm leading-6 text-gray-600">
                                    Placeholder copy for a focused skill area
                                    that can be expanded later.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
