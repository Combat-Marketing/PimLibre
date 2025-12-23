import { type BreadcrumbItem, type SharedData } from '@/types';
import { AppContent } from '@admin/Components/app-content';
import { AppShell } from '@admin/Components/app-shell';
import { Head, usePage } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';
import { AdminSidebar } from '../Components/admin-sidebar';
import { AdminTabContent } from '../Components/admin-tab-content';
import { AdminTabs } from '../Components/admin-tabs';
import PimlibreLogoIcon from '../Components/pimlibre-logo-icon';
import ProfileTab from '../Components/profile-tab';
import { useAdminStore } from '../Stores/useAdminStore';
import { TreeSidebar } from '../Components/tree-sidebar';

interface PageProps extends SharedData {
    mustVerifyEmail?: boolean;
    status?: string;
    twoFactor?: {
        enabled: boolean;
        requiresConfirmation: boolean;
    };
}

export default function AdminLayout({
    children,
}: PropsWithChildren<{ breadcrumbs?: BreadcrumbItem[] }>) {
    const { props } = usePage<PageProps>();
    const { tabs, selectTab, closeTab } = useAdminStore();

    const activeTab = tabs.find((t) => t.active);

    return (
        <AppShell variant="sidebar" className="bg-admin-bg text-admin-text">
            {activeTab && <Head title={activeTab.title} />}
            <AdminSidebar />
            <TreeSidebar />
            <AppContent
                variant="sidebar"
                className="flex h-svh flex-col overflow-hidden bg-admin-bg p-0!"
            >
                <AdminTabs
                    tabs={tabs}
                    onTabClose={closeTab}
                    onTabSelect={selectTab}
                />
                <div className="relative flex-1 overflow-hidden bg-[#f0f0f0]">
                    {tabs.length === 0 ? (
                        <div className="absolute inset-0 flex items-center justify-center opacity-10">
                            <Head title="PimLibre" />
                            <PimlibreLogoIcon className="size-64 fill-current text-gray-400" />
                        </div>
                    ) : (
                        tabs.map((tab) => (
                            <div
                                key={tab.id}
                                className={tab.active ? 'h-full' : 'hidden'}
                            >
                                {tab.id === 'dashboard' ? (
                                    <AdminTabContent
                                        title={tab.title}
                                        showSave={false}
                                    >
                                        {children}
                                    </AdminTabContent>
                                ) : tab.id === 'profile' ? (
                                    <AdminTabContent
                                        title={tab.title}
                                        showSave={false}
                                    >
                                        <ProfileTab
                                            mustVerifyEmail={
                                                !!props.mustVerifyEmail
                                            }
                                            status={props.status}
                                            twoFactorEnabled={
                                                !!props.twoFactor?.enabled
                                            }
                                            requiresConfirmation={
                                                !!props.twoFactor
                                                    ?.requiresConfirmation
                                            }
                                        />
                                    </AdminTabContent>
                                ) : (
                                    <AdminTabContent title={tab.title}>
                                        {tab.content}
                                    </AdminTabContent>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </AppContent>
        </AppShell>
    );
}
