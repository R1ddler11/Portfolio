import { useRef } from 'react';

import useNearViewport from '../hooks/use-near-viewport';
import ScrollReveal from './ScrollReveal';
import ShapeGrid from './ShapeGrid';

export default function StoryPanel({
    eyebrow,
    title,
    text,
    note,
    align = 'left',
    tone = 'light',
}) {
    const sectionRef = useRef(null);
    const isDark = tone === 'dark';
    const shouldRenderShapeGrid = useNearViewport(sectionRef, '600px', false);
    const textAlign = align === 'center' ? 'text-center' : 'text-left';
    const justify = align === 'center' ? 'mx-auto items-center' : 'items-start';

    return (
        // Story beat between portfolio sections
        <section
            ref={sectionRef}
            className={`relative isolate flex min-h-[82vh] items-center overflow-hidden border-b px-5 py-24 md:px-8 ${
                isDark
                    ? 'border-neutral-800 bg-black text-white'
                    : 'border-neutral-200 bg-white text-black'
            }`}
        >
            {isDark ? (
                <>
                    {shouldRenderShapeGrid ? (
                        <ShapeGrid
                            borderColor="rgba(255,255,255,0.18)"
                            className="absolute inset-0 z-0 opacity-90"
                            direction="diagonal"
                            hoverFillColor="rgba(255,255,255,0.16)"
                            hoverTrailAmount={10}
                            shape="square"
                            speed={0.12}
                            squareSize={48}
                        />
                    ) : null}
                    <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.08),rgba(0,0,0,0.82)_74%)]" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-black to-transparent" />
                </>
            ) : (
                <div className="absolute inset-0 -z-10 bg-[linear-gradient(#f4f4f5_1px,transparent_1px),linear-gradient(90deg,#f4f4f5_1px,transparent_1px)] bg-[size:56px_56px] opacity-70" />
            )}
            <div
                className={`pointer-events-none absolute top-1/2 right-[-8rem] h-72 w-72 -translate-y-1/2 rounded-full border ${
                    isDark ? 'z-[1] border-white/15' : '-z-10 border-black/10'
                }`}
            />
            <div
                className={`pointer-events-none absolute bottom-16 left-8 hidden h-px w-1/3 md:block ${
                    isDark ? 'bg-white/20' : 'bg-black/10'
                }`}
            />

            <div className="relative z-10 mx-auto w-full max-w-7xl">
                <div
                    className={`flex max-w-4xl flex-col ${justify} ${textAlign}`}
                >
                    <p
                        className={`text-xs font-semibold tracking-[0.32em] uppercase ${
                            isDark ? 'text-neutral-400' : 'text-neutral-500'
                        }`}
                    >
                        {eyebrow}
                    </p>
                    <ScrollReveal
                        baseOpacity={isDark ? 0.18 : 0.14}
                        baseRotation={align === 'center' ? 0 : 4}
                        blurStrength={isDark ? 8 : 6}
                        containerClassName="mt-7 max-w-5xl"
                        enableBlur={true}
                        textClassName={`tracking-tight ${
                            align === 'center' ? 'text-center' : 'text-left'
                        } ${isDark ? 'text-white' : 'text-black'}`}
                        wordAnimationEnd="center center"
                    >
                        {`${title} ${text}`}
                    </ScrollReveal>
                    {note ? (
                        <p
                            className={`mt-10 max-w-xl text-sm leading-6 ${
                                isDark ? 'text-neutral-500' : 'text-neutral-500'
                            }`}
                        >
                            {note}
                        </p>
                    ) : null}
                </div>
            </div>
        </section>
    );
}
