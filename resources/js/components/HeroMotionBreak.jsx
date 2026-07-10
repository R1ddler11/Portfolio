import CurvedLoop from './CurvedLoop';

export default function HeroMotionBreak() {
    return (
        // Motion story break below the hero
        <section
            className="h-72 w-full overflow-hidden border-y border-neutral-200 bg-white md:h-96"
            aria-label="Alfarez motion story marquee"
        >
            <CurvedLoop
                className="fill-black text-6xl font-bold uppercase md:text-8xl"
                curveAmount={130}
                direction="left"
                interactive={true}
                marqueeText="ALFAREZ - CODE - MOTION - GAME DEV - CREATIVE WEB - INTERACTION -"
                speed={1.7}
            />
        </section>
    );
}
