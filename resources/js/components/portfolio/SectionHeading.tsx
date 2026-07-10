type SectionHeadingProps = {
    eyebrow: string;
    title: string;
    description?: string;
};

export default function SectionHeading({
    eyebrow,
    title,
    description,
}: SectionHeadingProps) {
    return (
        <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.24em] text-gray-500 uppercase">
                {eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">
                {title}
            </h2>
            {description ? (
                <p className="mt-4 text-base leading-7 text-gray-600">
                    {description}
                </p>
            ) : null}
        </div>
    );
}
