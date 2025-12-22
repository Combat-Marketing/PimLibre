import { type BreadcrumbItem, type SharedData } from '@/types';
import { AppContent } from '@admin/Components/app-content';
import { AppShell } from '@admin/Components/app-shell';
import { Head, usePage } from '@inertiajs/react';
import { useState, type PropsWithChildren } from 'react';
import { AdminSidebar } from '../Components/admin-sidebar';
import { AdminTabContent } from '../Components/admin-tab-content';
import { AdminTabs } from '../Components/admin-tabs';
import { FolderView } from '../Components/folder-view';
import PimlibreLogoIcon from '../Components/pimlibre-logo-icon';
import ProfileTab from '../Components/profile-tab';
import { TreeSidebar, type TreeItem } from '../Components/tree-sidebar';

interface Tab {
    id: string;
    title: string;
    type: 'document' | 'asset' | 'object' | 'dashboard' | 'other' | 'profile';
    active: boolean;
    content?: React.ReactNode;
}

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
    const [tabs, setTabs] = useState<Tab[]>([
        {
            id: 'dashboard',
            title: 'Main Dashboard',
            type: 'dashboard',
            active: true,
        },
    ]);

    const handleTabClose = (id: string) => {
        setTabs((prev) => {
            const newTabs = prev.filter((t) => t.id !== id);
            if (newTabs.length > 0 && prev.find((t) => t.id === id)?.active) {
                newTabs[newTabs.length - 1].active = true;
            }
            return newTabs;
        });
    };

    const handleCloseAllTabs = () => {
        setTabs([]);
    };

    const handleTabSelect = (id: string) => {
        setTabs((prev) => prev.map((t) => ({ ...t, active: t.id === id })));
    };

    const handleItemClick = (item: TreeItem) => {
        setTabs((prev) => {
            const existing = prev.find((t) => t.id === item.id);
            if (existing) {
                return prev.map((t) => ({ ...t, active: t.id === item.id }));
            }
            const type: Tab['type'] =
                item.type === 'object' || item.id.startsWith('o')
                    ? 'object'
                    : item.type === 'asset' || item.id.startsWith('a')
                      ? 'asset'
                      : 'document';

            // Determine if it's an asset or object folder to show grid/list
            const isAssetFolder =
                item.type === 'folder' &&
                (item.id.startsWith('a') ||
                    item.title === 'Assets' ||
                    item.id === 'asset-root');
            const isObjectFolder =
                item.type === 'folder' &&
                (item.id.startsWith('o') ||
                    item.title === 'Objects' ||
                    item.id === 'object-root');

            const content = isAssetFolder ? (
                <FolderView title={item.title} type="asset" />
            ) : isObjectFolder ? (
                <FolderView title={item.title} type="object" />
            ) : item.type === 'folder' ? (
                <div className="p-4">Folder content for {item.title}</div>
            ) : (
                <div className="p-4">
                    Demo content for {item.title} ({item.type})
                </div>
            );

            return [
                ...prev.map((t) => ({ ...t, active: false })),
                {
                    id: item.id,
                    title: item.title,
                    type,
                    active: true,
                    content,
                },
            ];
        });
    };

    const handleNavClick = (title: string) => {
        if (title === 'Main Dashboard') {
            setTabs((prev) => {
                const existing = prev.find((t) => t.id === 'dashboard');
                if (existing) {
                    return prev.map((t) => ({
                        ...t,
                        active: t.id === 'dashboard',
                    }));
                }
                return [
                    ...prev.map((t) => ({ ...t, active: false })),
                    {
                        id: 'dashboard',
                        title: 'Main Dashboard',
                        type: 'dashboard',
                        active: true,
                    },
                ];
            });
            return;
        }

        if (title === 'Profile') {
            setTabs((prev) => {
                const existing = prev.find((t) => t.id === 'profile');
                if (existing) {
                    return prev.map((t) => ({
                        ...t,
                        active: t.id === 'profile',
                    }));
                }
                return [
                    ...prev.map((t) => ({ ...t, active: false })),
                    {
                        id: 'profile',
                        title: 'Profile settings',
                        type: 'profile',
                        active: true,
                    },
                ];
            });
            return;
        }

        setTabs((prev) => {
            const id = `nav-${title.toLowerCase().replace(/\s+/g, '-')}`;
            const existing = prev.find((t) => t.id === id);
            if (existing) {
                return prev.map((t) => ({ ...t, active: t.id === id }));
            }
            return [
                ...prev.map((t) => ({ ...t, active: false })),
                {
                    id,
                    title,
                    type: 'other',
                    active: true,
                    content: <div className="p-4">Demo tab for {title}</div>,
                },
            ];
        });
    };

    const activeTab = tabs.find((t) => t.active);

    return (
        <AppShell variant="sidebar" className="bg-admin-bg text-admin-text">
            {activeTab && <Head title={activeTab.title} />}
            <AdminSidebar
                onNavClick={handleNavClick}
                onCloseAllTabs={handleCloseAllTabs}
            />
            <TreeSidebar onItemClick={handleItemClick} />
            <AppContent
                variant="sidebar"
                className="flex h-svh flex-col overflow-hidden bg-admin-bg p-0!"
            >
                <AdminTabs
                    tabs={tabs}
                    onTabClose={handleTabClose}
                    onTabSelect={handleTabSelect}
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
