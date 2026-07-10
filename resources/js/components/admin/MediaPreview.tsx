import type { AdminFieldConfig } from '@/types/admin';

export function MediaPreview({
    field,
    value,
}: {
    field: AdminFieldConfig;
    value?: string | number | boolean | null;
}) {
    if (!value || typeof value !== 'string') {
        return null;
    }

    if (field.preview === 'image') {
        return (
            <div className="mt-3 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50">
                <img
                    alt={`${field.label} preview`}
                    className="h-40 w-full object-cover"
                    src={value}
                />
            </div>
        );
    }

    return (
        <a
            className="mt-3 inline-flex rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-700 transition-colors hover:border-black hover:text-black"
            href={value}
            rel="noreferrer"
            target="_blank"
        >
            View current {field.preview === 'model' ? 'model' : 'file'}
        </a>
    );
}
