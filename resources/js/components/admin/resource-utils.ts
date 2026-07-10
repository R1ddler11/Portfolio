import type { AdminContentItem, AdminFieldConfig } from '@/types/admin';

export type AdminFormValue = string | number | boolean | File | null;

export function buildInitialData(
    fields: AdminFieldConfig[],
    item: AdminContentItem = {},
) {
    return fields.reduce(
        (data, field) => ({
            ...data,
            [field.name]:
                field.type === 'file'
                    ? null
                    : (item[field.name] ??
                      field.defaultValue ??
                      (field.type === 'checkbox' ? false : '')),
        }),
        {} as Record<string, AdminFormValue>,
    );
}
