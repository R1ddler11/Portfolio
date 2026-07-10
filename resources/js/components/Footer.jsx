import BlurText from './BlurText';

const defaultSocialLinks = [
    { label: 'GitHub', url: '#' },
    { label: 'LinkedIn', url: '#' },
    { label: 'Instagram', url: '#' },
];

const whatsappMessage =
    'Hi, I am interested in buying a product from your portfolio. Can you share more details?';
const whatsappUrl = `https://wa.me/628971736158?text=${encodeURIComponent(whatsappMessage)}`;

export default function Footer({ novaPlan, settings = {} }) {
    const socialLinks = settings.socialLinks?.length
        ? settings.socialLinks
        : defaultSocialLinks;
    const email = settings.email || 'hello@alfarez.dev';
    const name = settings.name || 'Alfarez';
    const tagline =
        settings.tagline ||
        'Student, game developer, and creative web builder.';
    const footerHeadline =
        settings.footerHeadline || "Let's build something meaningful.";
    const footerCopy =
        settings.footerCopy ||
        'Thanks for visiting my portfolio. This is still a growing space -- just like my journey as a developer.';

    return (
        // Footer - Let's Build Something
        <footer className="bg-white px-5 py-16 text-black md:px-8" id="contact">
            <div className="mx-auto max-w-7xl border-t border-neutral-200 pt-12">
                <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
                    <div>
                        <BlurText
                            animateBy="letters"
                            className="text-2xl font-semibold text-black md:text-4xl"
                            delay={60}
                            direction="bottom"
                            stepDuration={0.35}
                            text={footerHeadline}
                        />
                        <p className="mt-5 max-w-xl text-base leading-7 text-neutral-600">
                            {footerCopy}
                        </p>
                        <a
                            className="mt-7 inline-flex w-fit items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-neutral-800"
                            href={whatsappUrl}
                            rel="noreferrer"
                            target="_blank"
                        >
                            Contact Me
                        </a>
                        <p className="mt-8 text-xl font-semibold">{name}</p>
                        <p className="mt-2 text-sm text-neutral-600">
                            {tagline}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-semibold tracking-[0.25em] text-neutral-500 uppercase">
                            Social
                        </p>
                        <div className="mt-4 flex flex-wrap gap-4 text-sm">
                            {socialLinks.map((link) => (
                                <a
                                    className="text-neutral-600 hover:text-black"
                                    href={link.url || '#'}
                                    key={link.label}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                        <a
                            className="mt-6 block text-sm font-medium text-black"
                            href={`mailto:${email}`}
                        >
                            {email}
                        </a>
                    </div>

                    <div>
                        <p className="text-xs font-semibold tracking-[0.25em] text-neutral-500 uppercase">
                            Nova Content Plan
                        </p>
                        <ul className="mt-4 space-y-2 text-sm text-neutral-600">
                            {novaPlan.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>Copyright 2026 {name}. All rights reserved.</p>
                    <p>Laravel / React / Tailwind / Radix UI / Nova-ready</p>
                </div>
            </div>
        </footer>
    );
}
