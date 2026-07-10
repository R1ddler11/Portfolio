import { FormEvent } from 'react';
import { useForm } from '@inertiajs/react';

import { settingsFields } from '@/data/adminDashboardConfig';
import type { AdminFieldConfig } from '@/types/admin';

import { FieldInput } from './FieldInput';
import { buildInitialData } from './resource-utils';
import { SectionHeading } from './SectionHeading';
import { SubmitButton } from './SubmitButton';

export function SettingsManager({
    description = 'Edit global website copy and media.',
    fields = settingsFields,
    settings,
    title = 'Settings',
}: {
    description?: string;
    fields?: AdminFieldConfig[];
    settings: Record<string, string>;
    title?: string;
}) {
    const form = useForm(buildInitialData(settingsFields, settings));

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/admin/settings', {
            forceFormData: true,
            preserveScroll: true,
        });
    }

    return (
        <section className="rounded-3xl border border-neutral-200 bg-neutral-50 p-5 shadow-sm md:p-6">
            <SectionHeading description={description} title={title} />
            <form className="mt-5 grid gap-4 lg:grid-cols-2" onSubmit={submit}>
                {fields.map((field) => (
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
                        Save {title}
                    </SubmitButton>
                </div>
            </form>
        </section>
    );
}
