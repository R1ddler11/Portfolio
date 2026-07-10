import { Head } from '@inertiajs/react';

import { AdminHeader } from '@/components/admin/AdminHeader';
import { ResourceSection } from '@/components/admin/ResourceSection';
import { SettingsManager } from '@/components/admin/SettingsManager';
import {
    dashboardSections,
    fieldsForSettingsSection,
    resourceConfigByKey,
    settingsSectionByKey,
} from '@/data/adminDashboardConfig';
import type { AdminContent, AdminContentItem } from '@/types/admin';

type DashboardProps = {
    content: AdminContent;
};

export default function Dashboard({ content }: DashboardProps) {
    return (
        <>
            <Head title="Portfolio Admin" />
            <div className="min-h-full bg-white p-4 text-black md:p-8">
                <AdminHeader content={content} />

                <div className="mt-8 space-y-8">
                    {dashboardSections.map((section) => {
                        if (section.kind === 'settings') {
                            const config = settingsSectionByKey(
                                section.settingsKey,
                            );

                            if (!config) return null;

                            return (
                                <div
                                    className="scroll-mt-6"
                                    id={config.key}
                                    key={config.key}
                                >
                                    <SettingsManager
                                        description={config.description}
                                        fields={fieldsForSettingsSection(
                                            config.key,
                                        )}
                                        settings={content.settings}
                                        title={config.title}
                                    />
                                </div>
                            );
                        }

                        const config = resourceConfigByKey(section.resourceKey);

                        if (!config) return null;

                        return (
                            <div
                                className="scroll-mt-6"
                                id={sectionAnchor(config.key)}
                                key={config.key}
                            >
                                <ResourceSection
                                    config={config}
                                    items={getItems(content, config.key)}
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Portfolio Admin',
            href: '/dashboard',
        },
    ],
};

function getItems(content: AdminContent, key: string) {
    return (content[key as keyof AdminContent] || []) as AdminContentItem[];
}

function sectionAnchor(key: string) {
    return (
        {
            storyPanels: 'story-panels',
        }[key] || key
    );
}
