import type {
    AdminCollectionConfig,
    AdminDashboardSectionConfig,
    AdminFieldConfig,
    AdminSettingsSectionConfig,
} from '@/types/admin';

export const mediaHelp =
    'Upload a file to store it in Laravel storage, or paste an existing URL in the text field above.';
const animatedMediaHelp =
    'Upload JPG, PNG, WebP, SVG, or animated GIF media. GIFs are stored directly so animation is preserved.';
const projectProductImageAccept =
    'image/jpeg,image/png,image/webp,image/gif,image/svg+xml';

export const settingsFields: AdminFieldConfig[] = [
    { name: 'name', label: 'Brand / Name' },
    { name: 'tagline', label: 'Short Tagline' },
    { name: 'hero_label', label: 'Hero Label' },
    { name: 'hero_intro', label: 'Hero Intro', type: 'textarea' },
    { name: 'hero_summary', label: 'Hero Summary', type: 'textarea' },
    { name: 'bio', label: 'About Bio', type: 'textarea' },
    { name: 'email', label: 'Contact Email' },
    {
        name: 'social_links',
        label: 'Social Links',
        type: 'textarea',
        placeholder: 'GitHub|https://github.com/username',
        helper: 'One link per line. Format: Label|URL',
    },
    { name: 'profile_image', label: 'Profile Image URL' },
    {
        name: 'profile_image_upload',
        label: 'Upload Profile Image',
        type: 'file',
        accept: 'image/*',
        currentField: 'profile_image',
        helper: mediaHelp,
        preview: 'image',
    },
    { name: 'hero_preview_image', label: 'Hero Preview Image URL' },
    {
        name: 'hero_preview_image_upload',
        label: 'Upload Hero Preview Image',
        type: 'file',
        accept: 'image/*',
        currentField: 'hero_preview_image',
        helper: mediaHelp,
        preview: 'image',
    },
    { name: 'lanyard_card_model', label: 'Lanyard Card Model URL' },
    {
        name: 'lanyard_card_model_upload',
        label: 'Upload Lanyard Card Model',
        type: 'file',
        accept: '.glb,.gltf',
        currentField: 'lanyard_card_model',
        helper: 'Upload a .glb or .gltf card model for the draggable lanyard.',
        preview: 'model',
    },
    { name: 'lanyard_card_image', label: 'Lanyard Front Card Image URL' },
    {
        name: 'lanyard_card_image_upload',
        label: 'Upload Lanyard Front Card Image',
        type: 'file',
        accept: 'image/*',
        currentField: 'lanyard_card_image',
        helper: 'Use this to change the front image on the lanyard card without replacing the 3D model.',
        preview: 'image',
        cropAspect: 0.72,
        cropOutputWidth: 720,
        cropOutputHeight: 1000,
    },
    {
        name: 'lanyard_card_back_image',
        label: 'Lanyard Back Card Image URL',
    },
    {
        name: 'lanyard_card_back_image_upload',
        label: 'Upload Lanyard Back Card Image',
        type: 'file',
        accept: 'image/*',
        currentField: 'lanyard_card_back_image',
        helper: 'Use this to change the back image on the draggable lanyard card.',
        preview: 'image',
        cropAspect: 0.72,
        cropOutputWidth: 720,
        cropOutputHeight: 1000,
    },
    { name: 'lanyard_band_texture', label: 'Lanyard Band Texture URL' },
    {
        name: 'lanyard_band_texture_upload',
        label: 'Upload Lanyard Band Texture',
        type: 'file',
        accept: 'image/*',
        currentField: 'lanyard_band_texture',
        helper: 'Upload the image texture used on the lanyard strap.',
        preview: 'image',
    },
    { name: 'footer_headline', label: 'Footer Headline' },
    { name: 'footer_copy', label: 'Footer Copy', type: 'textarea' },
];

export const collectionConfigs: AdminCollectionConfig[] = [
    {
        key: 'storyPanels',
        type: 'story-panels',
        title: 'Story Panels',
        singularTitle: 'Story Panel',
        description: 'The story beats between major portfolio sections.',
        fields: [
            { name: 'eyebrow', label: 'Eyebrow' },
            { name: 'title', label: 'Title' },
            { name: 'text', label: 'Story Text', type: 'textarea' },
            { name: 'note', label: 'Small Note', type: 'textarea' },
            {
                name: 'align',
                label: 'Alignment',
                type: 'select',
                options: ['', 'center'],
            },
            {
                name: 'tone',
                label: 'Tone',
                type: 'select',
                options: ['', 'dark'],
            },
            {
                name: 'active',
                label: 'Visible',
                type: 'checkbox',
                defaultValue: true,
            },
            { name: 'sort_order', label: 'Order', type: 'number' },
        ],
    },
    {
        key: 'projects',
        type: 'projects',
        title: 'Projects',
        singularTitle: 'Project',
        description:
            'Cards, dialogs, tech stack labels, images, and project links.',
        fields: [
            { name: 'title', label: 'Title' },
            { name: 'slug', label: 'Slug' },
            { name: 'category', label: 'Category' },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'details', label: 'Dialog Details', type: 'textarea' },
            {
                name: 'tech_stack',
                label: 'Tech Stack',
                type: 'textarea',
                placeholder: 'Laravel, React, Tailwind',
            },
            { name: 'image', label: 'Project Image URL' },
            {
                name: 'image_upload',
                label: 'Upload Project Image',
                type: 'file',
                accept: projectProductImageAccept,
                currentField: 'image',
                helper: animatedMediaHelp,
                preview: 'image',
            },
            { name: 'demo_url', label: 'Demo URL' },
            { name: 'github_url', label: 'GitHub URL' },
            { name: 'status', label: 'Status' },
            { name: 'featured', label: 'Featured', type: 'checkbox' },
            { name: 'sort_order', label: 'Order', type: 'number' },
        ],
    },
    {
        key: 'products',
        type: 'products',
        title: 'Products',
        singularTitle: 'Product',
        description:
            'Digital products, templates, asset packs, images, and CTA links.',
        fields: [
            { name: 'name', label: 'Name' },
            { name: 'slug', label: 'Slug' },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'status', label: 'Status' },
            { name: 'price', label: 'Price', type: 'number' },
            { name: 'image', label: 'Product Image URL' },
            {
                name: 'image_upload',
                label: 'Upload Product Image',
                type: 'file',
                accept: projectProductImageAccept,
                currentField: 'image',
                helper: animatedMediaHelp,
                preview: 'image',
            },
            { name: 'product_url', label: 'Product URL' },
            {
                name: 'action',
                label: 'Button Text',
                defaultValue: 'View Product',
            },
            { name: 'sort_order', label: 'Order', type: 'number' },
        ],
    },
    {
        key: 'skills',
        type: 'skills',
        title: 'About Skills',
        singularTitle: 'Skill',
        description:
            'Skill chips shown in the Origin section: stack, discipline, level, and order.',
        fields: [
            { name: 'name', label: 'Skill Name' },
            { name: 'category', label: 'Category' },
            {
                name: 'level',
                label: 'Level',
                type: 'select',
                options: [
                    '',
                    'Learning',
                    'Comfortable',
                    'Practicing',
                    'Exploring',
                ],
            },
            {
                name: 'active',
                label: 'Visible',
                type: 'checkbox',
                defaultValue: true,
            },
            { name: 'sort_order', label: 'Order', type: 'number' },
        ],
    },
    {
        key: 'certificates',
        type: 'certificates',
        title: 'Certificates',
        singularTitle: 'Certificate',
        description:
            'Learning proofs, issuers, years, images, and certificate links.',
        fields: [
            { name: 'name', label: 'Name' },
            { name: 'issuer', label: 'Issuer' },
            { name: 'year', label: 'Year', type: 'number' },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'image', label: 'Certificate Image URL' },
            {
                name: 'image_upload',
                label: 'Upload Certificate Image',
                type: 'file',
                accept: 'image/*',
                currentField: 'image',
                helper: mediaHelp,
                preview: 'image',
            },
            { name: 'sort_order', label: 'Order', type: 'number' },
        ],
    },
];

export const settingsSectionConfigs: AdminSettingsSectionConfig[] = [
    {
        key: 'hero',
        title: 'Hero',
        description:
            'Main opening section: brand name, tagline, intro copy, and preview image.',
        fieldNames: [
            'name',
            'hero_label',
            'hero_intro',
            'hero_summary',
            'hero_preview_image',
            'hero_preview_image_upload',
        ],
    },
    {
        key: 'about',
        title: 'About Me & Lanyard',
        description:
            'Origin story, profile media, and draggable React Bits lanyard assets.',
        fieldNames: [
            'bio',
            'profile_image',
            'profile_image_upload',
            'lanyard_card_model',
            'lanyard_card_model_upload',
            'lanyard_card_image',
            'lanyard_card_image_upload',
            'lanyard_card_back_image',
            'lanyard_card_back_image_upload',
        ],
    },
    {
        key: 'footer',
        title: 'Footer & Contact',
        description:
            'Closing invitation, contact email, social links, and footer identity.',
        fieldNames: [
            'name',
            'tagline',
            'email',
            'social_links',
            'footer_headline',
            'footer_copy',
        ],
    },
];

export const dashboardSections: AdminDashboardSectionConfig[] = [
    { kind: 'settings', settingsKey: 'hero' },
    { kind: 'resource', resourceKey: 'storyPanels' },
    { kind: 'settings', settingsKey: 'about' },
    { kind: 'resource', resourceKey: 'skills' },
    { kind: 'resource', resourceKey: 'projects' },
    { kind: 'resource', resourceKey: 'products' },
    { kind: 'resource', resourceKey: 'certificates' },
    { kind: 'settings', settingsKey: 'footer' },
];

export function fieldsForSettingsSection(sectionKey: string) {
    const section = settingsSectionByKey(sectionKey);

    return settingsFields.filter((field) =>
        section?.fieldNames.includes(field.name),
    );
}

export function resourceConfigByKey(resourceKey: string) {
    return collectionConfigs.find((config) => config.key === resourceKey);
}

export function settingsSectionByKey(sectionKey: string) {
    return settingsSectionConfigs.find((section) => section.key === sectionKey);
}
