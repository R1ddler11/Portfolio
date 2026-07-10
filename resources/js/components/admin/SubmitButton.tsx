import type { ReactNode } from 'react';

export function SubmitButton({
    children,
    processing,
}: {
    children: ReactNode;
    processing: boolean;
}) {
    return (
        <button
            className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-400"
            disabled={processing}
            type="submit"
        >
            {processing ? 'Saving...' : children}
        </button>
    );
}
