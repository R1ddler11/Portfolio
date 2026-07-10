import { lazy, Suspense } from 'react';

import BlurText from './BlurText';
import HeroStudioPreview from './HeroStudioPreview';
import RotatingText from './RotatingText';

const Silk = lazy(() => import('./Silk'));

export default function Hero({ settings = {} }) {
    const heroLabel = settings.heroLabel || 'Student / Creative Web Builder';
    const heroLabels = heroLabel.split('/').map((label) => label.trim());
    const heroName = settings.name || 'Alfarez';
    const heroTagline =
        settings.tagline ||
        'Student, game developer, and creative web builder.';
    const heroIntro =
        settings.heroIntro ||
        "Hi, I'm Alfarez -- a student, game developer, and creative web builder exploring the space between interactive design and technology.";
    const heroSummary =
        settings.heroSummary ||
        'My work starts with curiosity: a simple idea, a mechanic, a screen, or a story. From there, I turn concepts into playable, usable, and memorable digital experiences.';

    return (
        // Hero - The Beginning
        <section
            className="relative isolate overflow-hidden border-b border-neutral-200 bg-white"
            id="home"
        >
            <div className="pointer-events-none absolute inset-0 -z-20 opacity-100">
                <Suspense fallback={null}>
                    <Silk
                        color="#d6d6d6"
                        noiseIntensity={1.15}
                        rotation={0.2}
                        scale={1.05}
                        speed={2.8}
                    />
                </Suspense>
            </div>
            <div className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(115deg,#f8f8f8,#ffffff_42%,#ececec)]" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.24),rgba(255,255,255,0.68)_54%,rgba(255,255,255,0.9)_100%)]" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,255,255,0.88),rgba(255,255,255,0.5)_48%,rgba(255,255,255,0.78))]" />

            <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.28em] text-neutral-500 uppercase md:text-sm">
                        {heroLabels.map((label, index) => (
                            <span className="contents" key={label}>
                                {index > 0 && <span aria-hidden="true">/</span>}
                                <span>{label}</span>
                            </span>
                        ))}
                    </div>

                    <h1 className="mt-6 max-w-4xl text-5xl leading-[1.02] font-bold text-black md:text-6xl lg:text-7xl">
                        I build{' '}
                        <RotatingText
                            animate={{ y: 0, opacity: 1 }}
                            elementLevelClassName="leading-[1.02]"
                            exit={{ y: '-110%', opacity: 0 }}
                            initial={{ y: '110%', opacity: 0 }}
                            mainClassName="mx-1 inline-flex min-w-[10ch] rounded-2xl bg-black px-4 py-1 align-baseline text-white shadow-sm md:px-5 md:py-2"
                            rotationInterval={2200}
                            splitBy="words"
                            splitLevelClassName="overflow-hidden"
                            staggerDuration={0.035}
                            staggerFrom="last"
                            texts={['games', 'web apps', 'motion', 'systems']}
                            transition={{
                                type: 'spring',
                                damping: 30,
                                stiffness: 420,
                            }}
                        />{' '}
                        from code and imagination.
                    </h1>

                    <div className="mt-7 max-w-3xl">
                        <BlurText
                            animateBy="words"
                            className="text-lg leading-relaxed text-neutral-600 md:text-xl"
                            delay={120}
                            direction="top"
                            text={heroIntro}
                        />
                    </div>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-600">
                        {heroSummary}
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <a
                            className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-neutral-800"
                            href="#projects"
                        >
                            Explore My Work
                        </a>
                        <a
                            className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-black shadow-sm transition-colors hover:border-black"
                            href="#contact"
                        >
                            Contact Me
                        </a>
                    </div>
                </div>

                <div className="flex items-center justify-center lg:justify-end">
                    <HeroStudioPreview name={heroName} tagline={heroTagline} />
                </div>
            </div>
        </section>
    );
}
