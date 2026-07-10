export type AdminFieldType =
    | 'text'
    | 'textarea'
    | 'number'
    | 'checkbox'
    | 'select'
    | 'file';

export type AdminFieldConfig = {
    name: string;
    label: string;
    type?: AdminFieldType;
    placeholder?: string;
    options?: string[];
    defaultValue?: string | number | boolean;
    accept?: string;
    currentField?: string;
    helper?: string;
    preview?: 'image' | 'model' | 'file';
    cropAspect?: number;
    cropOutputWidth?: number;
    cropOutputHeight?: number;
};

export type AdminCollectionConfig = {
    key: string;
    type: string;
    title: string;
    singularTitle: string;
    description: string;
    fields: AdminFieldConfig[];
};

export type AdminSettingsSectionConfig = {
    key: string;
    title: string;
    description: string;
    fieldNames: string[];
};

export type AdminDashboardSectionConfig =
    | {
          kind: 'settings';
          settingsKey: string;
      }
    | {
          kind: 'resource';
          resourceKey: string;
      };

export type AdminContentItem = Record<string, string | number | boolean | null>;

export type AdminContent = {
    settings: Record<string, string>;
    storyPanels: AdminContentItem[];
    projects: AdminContentItem[];
    products: AdminContentItem[];
    skills: AdminContentItem[];
    certificates: AdminContentItem[];
};
