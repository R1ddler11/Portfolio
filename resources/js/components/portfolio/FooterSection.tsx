const socialLinks = ['GitHub', 'LinkedIn', 'Instagram'];

export default function FooterSection() {
    return (
        // Footer section
        <footer className="bg-black px-5 py-12 text-white sm:px-8" id="contact">
            <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
                <div>
                    <p className="text-xl font-semibold">Nadhi Studio</p>
                    <p className="mt-4 max-w-md text-sm leading-6 text-gray-400">
                        Personal portfolio for web development, game
                        development, and creative technology experiments.
                    </p>
                </div>

                <div>
                    <p className="text-sm font-semibold tracking-[0.2em] text-gray-400 uppercase">
                        Social
                    </p>
                    <div className="mt-4 flex flex-wrap gap-4 text-sm">
                        {socialLinks.map((link) => (
                            <a
                                className="text-gray-300 hover:text-white"
                                href="#"
                                key={link}
                            >
                                {link}
                            </a>
                        ))}
                    </div>
                </div>

                <div>
                    <p className="text-sm font-semibold tracking-[0.2em] text-gray-400 uppercase">
                        Contact
                    </p>
                    <a
                        className="mt-4 block text-sm text-gray-300 hover:text-white"
                        href="mailto:hello@nadhistudio.dev"
                    >
                        hello@nadhistudio.dev
                    </a>
                    <p className="mt-8 text-xs text-gray-500">
                        Copyright 2026 Nadhi Studio. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
