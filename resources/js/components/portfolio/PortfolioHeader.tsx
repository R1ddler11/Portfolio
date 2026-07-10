const navigationItems = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Products', href: '#products' },
    { label: 'Certificate', href: '#certificate' },
];

export default function PortfolioHeader() {
    return (
        <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
                <a
                    className="text-sm font-semibold tracking-wide text-black"
                    href="#hero"
                >
                    Alfarez Studio
                </a>

                <nav className="hidden items-center gap-6 text-sm text-gray-600 md:flex">
                    {navigationItems.map((item) => (
                        <a
                            className="transition-colors hover:text-black"
                            href={item.href}
                            key={item.href}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <a
                    className="rounded-full border border-black px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white"
                    href="#contact"
                >
                    Contact
                </a>
            </div>
        </header>
    );
}
