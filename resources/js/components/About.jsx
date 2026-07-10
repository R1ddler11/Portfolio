import BlurText from './BlurText';
import Lanyard from './Lanyard';
import { skills as fallbackSkills } from '../data/portfolioData';

const highlights = [
    {
        title: 'Game Development',
        description:
            'I explore mechanics, player feedback, and interactive systems.',
    },
    {
        title: 'Frontend Experiments',
        description:
            'I build clean interfaces with React, Tailwind, and modern UI patterns.',
    },
    {
        title: 'Creative Coding',
        description:
            'I like turning visual ideas into working digital experiences.',
    },
    {
        title: 'Motion & Interaction',
        description:
            'I use animation to make interfaces feel more alive and intentional.',
    },
];

export default function About({ settings = {}, skills = fallbackSkills }) {
    const bio =
        settings.bio ||
        "I'm a student and developer who enjoys turning ideas into interactive projects. I started from curiosity - experimenting with games, interfaces, animation, and code - and slowly shaped that curiosity into real projects. I like building things that feel simple on the surface, but meaningful when people interact with them.";

    return (
        // About Me - The Origin
        <section
            className="border-b border-neutral-200 bg-white px-5 py-24 md:px-8"
            id="about"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                <LanyardStage settings={settings} />

                <div className="mx-auto w-full max-w-3xl lg:mx-0">
                    <p className="text-xs font-semibold tracking-[0.3em] text-neutral-500 uppercase">
                        About Me
                    </p>
                    <h2 className="mt-4 text-4xl font-semibold tracking-tight text-black md:text-5xl">
                        The Origin
                    </h2>
                    <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-700 md:text-lg">
                        {bio}
                    </p>

                    <div className="mt-7">
                        <BlurText
                            animateBy="words"
                            className="text-base leading-relaxed text-neutral-700 md:text-lg"
                            delay={160}
                            direction="top"
                            stepDuration={0.45}
                            text="Curiosity became my starting point."
                        />
                    </div>

                    <div className="mt-10 rounded-3xl border border-neutral-200 bg-neutral-50 p-5 shadow-sm">
                        <p className="text-xs font-semibold tracking-[0.28em] text-neutral-500 uppercase">
                            Skills
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {skills.map((skill) => (
                                <span
                                    className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-700 shadow-sm"
                                    key={skill.name}
                                    title={[skill.category, skill.level]
                                        .filter(Boolean)
                                        .join(' / ')}
                                >
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
                        {highlights.map((item) => (
                            <article
                                className="rounded-2xl border border-neutral-200 bg-white p-5 text-center shadow-sm"
                                key={item.title}
                            >
                                <h3 className="text-base font-semibold text-black">
                                    {item.title}
                                </h3>
                                <p className="mt-3 text-sm leading-6 text-neutral-600">
                                    {item.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function LanyardStage({ settings }) {
    return (
        <div className="relative mx-auto -mt-24 min-h-[746px] w-full max-w-md justify-self-center overflow-visible">
            <div className="pointer-events-auto absolute inset-x-[-5.5rem] top-0 bottom-[-2.5rem] z-20">
                <Lanyard
                    cardBackTextureUrl={settings.lanyardCardBackImage}
                    cardModelUrl={settings.lanyardCardModel}
                    cardTextureUrl={settings.lanyardCardImage}
                    fov={18}
                    gravity={[0, -40, 0]}
                    position={[0, 0, 17]}
                />
            </div>
        </div>
    );
}
