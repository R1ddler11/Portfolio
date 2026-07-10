import { FormEvent } from 'react';
import { router, useForm } from '@inertiajs/react';

import type { AdminCollectionConfig, AdminContentItem } from '@/types/admin';

import { FieldInput } from './FieldInput';
import { buildInitialData } from './resource-utils';
import { SectionHeading } from './SectionHeading';
import { SubmitButton } from './SubmitButton';

export function ResourceSection({
    config,
    items,
}: {
    config: AdminCollectionConfig;
    items: AdminContentItem[];
}) {
    return (
        <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
            <SectionHeading
                description={config.description}
                eyebrow={`${items.length} item${items.length === 1 ? '' : 's'}`}
                title={config.title}
            />
            <CreateResourceForm config={config} itemCount={items.length} />
            <div className="mt-6 grid gap-4 xl:grid-cols-2">
                {items.map((item) => (
                    <EditableResourceForm
                        config={config}
                        item={item}
                        key={String(item.id)}
                    />
                ))}
            </div>
        </section>
    );
}

function CreateResourceForm({
    config,
    itemCount,
}: {
    config: AdminCollectionConfig;
    itemCount: number;
}) {
    const form = useForm(
        buildInitialData(config.fields, {
            sort_order: itemCount + 1,
        }),
    );

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post(`/admin/${config.type}`, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    }

    return (
        <details className="mt-5 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-4">
            <summary className="cursor-pointer text-sm font-semibold text-black">
                Add {config.singularTitle}
            </summary>
            <form className="mt-4 grid gap-4 lg:grid-cols-2" onSubmit={submit}>
                {config.fields.map((field) => (
                    <FieldInput
                        data={form.data}
                        errors={form.errors}
                        field={field}
                        key={field.name}
                        setData={form.setData}
                    />
                ))}
                <div className="lg:col-span-2">
                    <SubmitButton processing={form.processing}>
                        Create {config.singularTitle}
                    </SubmitButton>
                </div>
            </form>
        </details>
    );
}

function EditableResourceForm({
    config,
    item,
}: {
    config: AdminCollectionConfig;
    item: AdminContentItem;
}) {
    const form = useForm(buildInitialData(config.fields, item));

    function submit(event: FormEvent) {
        event.preventDefault();
        form.transform((data) => ({ ...data, _method: 'patch' }));
        form.post(`/admin/${config.type}/${item.id}`, {
            forceFormData: true,
            onFinish: () => form.transform((data) => data),
            preserveScroll: true,
        });
    }

    function destroy() {
        if (!window.confirm('Delete this portfolio item?')) return;
        router.delete(`/admin/${config.type}/${item.id}`, {
            preserveScroll: true,
        });
    }

    return (
        <article className="rounded-2xl border border-neutral-200 bg-white p-4">
            <form className="grid gap-4 md:grid-cols-2" onSubmit={submit}>
                {config.fields.map((field) => (
                    <FieldInput
                        data={form.data}
                        errors={form.errors}
                        field={field}
                        key={field.name}
                        setData={form.setData}
                    />
                ))}
                <div className="flex flex-wrap gap-3 md:col-span-2">
                    <SubmitButton processing={form.processing}>
                        Save
                    </SubmitButton>
                    <button
                        className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition-colors hover:border-red-500"
                        onClick={destroy}
                        type="button"
                    >
                        Delete
                    </button>
                </div>
            </form>
        </article>
    );
}
