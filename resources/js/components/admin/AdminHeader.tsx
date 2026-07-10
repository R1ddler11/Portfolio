import {
    collectionConfigs,
    dashboardSections,
} from '@/data/adminDashboardConfig';
import type { AdminContent } from '@/types/admin';

export function AdminHeader({ content }: { content: AdminContent }) {
    const totalItems = collectionConfigs.reduce(
        (count, config) => count + getItems(content, config.key).length,
        0,
    );

    return (
        <>
            <header className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm md:p-8">
                <p className="text-xs font-semibold tracking-[0.28em] text-neutral-500 uppercase">
                    Alfarez Admin
                </p>
                <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
                            Portfolio Content Dashboard
                        </h1>
                        <p className="mt-4 max-w-3xl text-sm leading-6 text-neutral-600 md:text-base">
                            Edit the public portfolio in the same order visitors
                            experience it: hero, about, skills, projects,
                            products, certificates, and footer.
                        </p>
                    </div>
                    <a
                        className="inline-flex w-fit rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-black transition-colors hover:border-black"
                        href="/"
                        target="_blank"
                    >
                        View Public Site
                    </a>
                </div>
            </header>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
                <StatCard
                    label="Public Sections"
                    value={dashboardSections.length}
                />
                <StatCard label="Content Items" value={totalItems} />
                <StatCard label="Media Uploads" value="Enabled" />
            </div>
        </>
    );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
    return (
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                {label}
            </p>
            <p className="mt-3 text-2xl font-semibold text-black">{value}</p>
        </div>
    );
}

function getItems(content: AdminContent, key: string) {
    return (content[key as keyof AdminContent] || []) as unknown[];
}
