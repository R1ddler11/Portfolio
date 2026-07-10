export function SectionHeading({
    description,
    eyebrow,
    title,
}: {
    description: string;
    eyebrow?: string;
    title: string;
}) {
    return (
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
                {eyebrow ? (
                    <p className="text-xs font-semibold tracking-[0.24em] text-neutral-500 uppercase">
                        {eyebrow}
                    </p>
                ) : null}
                <h2 className="text-2xl font-semibold tracking-tight text-black">
                    {title}
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-neutral-600">
                    {description}
                </p>
            </div>
        </div>
    );
}
