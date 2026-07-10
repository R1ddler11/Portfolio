import BlurText from './BlurText';

const defaultProductImages = [
    '/images/products/game-ui-asset-pack.svg',
    '/images/products/portfolio-starter-template.svg',
    '/images/products/developer-motion-components.svg',
    '/images/products/minimal-laravel-react-kit.svg',
];

export default function Products({ products }) {
    return (
        // Products - Things I Share
        <section
            className="border-b border-neutral-200 bg-white px-5 py-24 md:px-8"
            id="products"
        >
            <div className="mx-auto max-w-7xl">
                <div className="max-w-3xl">
                    <p className="text-xs font-semibold tracking-[0.3em] text-neutral-500 uppercase">
                        Products
                    </p>
                    <h2 className="mt-4 text-4xl font-semibold tracking-tight text-black md:text-5xl">
                        Things I Share
                    </h2>
                    <div className="mt-5">
                        <BlurText
                            animateBy="words"
                            className="text-base leading-8 text-neutral-700 md:text-lg"
                            delay={120}
                            direction="top"
                            text="Not everything I build stays as a private experiment. Some ideas become products, templates, tools, or assets that others can use, learn from, or customize."
                        />
                    </div>
                </div>

                <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {products.map((product, index) => (
                        <article
                            className="flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm"
                            key={product.name}
                        >
                            <div className="h-52 overflow-hidden border-b border-neutral-200 bg-neutral-50 md:h-56">
                                <img
                                    alt={`${product.name} preview`}
                                    className="h-full w-full object-cover"
                                    loading="lazy"
                                    src={getProductImage(product, index)}
                                />
                            </div>
                            <div className="flex flex-1 flex-col p-6">
                                <p className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                                    {product.status}
                                </p>
                                <h3 className="mt-3 text-xl font-semibold text-black">
                                    {product.name}
                                </h3>
                                <p className="mt-3 text-sm leading-6 text-neutral-600">
                                    {product.description}
                                </p>
                                <div className="mt-auto pt-6">
                                    <a
                                        className="inline-flex rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-black transition-colors hover:border-black"
                                        href={product.productUrl || '#contact'}
                                    >
                                        {product.action}
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

function getProductImage(product, index) {
    if (hasUsableImage(product.image)) {
        return product.image;
    }

    return defaultProductImages[index % defaultProductImages.length];
}

function hasUsableImage(url) {
    return Boolean(url && String(url).trim() && String(url).trim() !== '#');
}
