import SectionHeading from './SectionHeading';

const products = [
    {
        name: 'Game UI Kit',
        description:
            'Reusable interface layouts for menus, profile panels, shops, and lobby screens.',
        status: 'Planning',
        image: '/images/products/game-ui-asset-pack.svg',
    },
    {
        name: 'Portfolio Template',
        description:
            'A minimal Laravel and React starter prepared for developer portfolios.',
        status: 'Draft',
        image: '/images/products/portfolio-starter-template.svg',
    },
    {
        name: 'Animation Presets',
        description:
            'Small motion ideas and interaction patterns for future React Bits upgrades.',
        status: 'Coming soon',
        image: '/images/products/developer-motion-components.svg',
    },
];

export default function ProductsSection() {
    return (
        // Products section
        <section
            className="border-b border-gray-200 bg-white px-5 py-20 sm:px-8"
            id="products"
        >
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    description="A place for digital products, templates, systems, or small creative releases."
                    eyebrow="Products"
                    title="Digital creations in progress."
                />

                <div className="grid gap-5 md:grid-cols-3">
                    {products.map((product) => (
                        <article
                            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                            key={product.name}
                        >
                            <div className="h-48 border-b border-gray-200 bg-gray-50">
                                <img
                                    alt={`${product.name} preview`}
                                    className="h-full w-full object-cover"
                                    loading="lazy"
                                    src={product.image}
                                />
                            </div>
                            <div className="p-6">
                                <p className="text-xs font-semibold tracking-[0.2em] text-gray-500 uppercase">
                                    {product.status}
                                </p>
                                <h3 className="mt-3 text-xl font-semibold text-black">
                                    {product.name}
                                </h3>
                                <p className="mt-3 text-sm leading-6 text-gray-600">
                                    {product.description}
                                </p>
                                <a
                                    className="mt-6 inline-flex rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-black transition-colors hover:border-black"
                                    href="#contact"
                                >
                                    Learn More
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
