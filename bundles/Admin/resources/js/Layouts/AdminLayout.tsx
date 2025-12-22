import { AppContent } from '@admin/Components/app-content';
import { AppShell } from '@admin/Components/app-shell';
import { AdminSidebar } from '../Components/admin-sidebar';
import { TreeSidebar, type TreeItem } from '../Components/tree-sidebar';
import { AdminTabs } from '../Components/admin-tabs';
import { type BreadcrumbItem } from '@/types';
import { useState, type PropsWithChildren } from 'react';

interface Tab {
    id: string;
    title: string;
    type: 'document' | 'asset' | 'object';
    active: boolean;
}

export default function AdminLayout({
    children,
}: PropsWithChildren<{ breadcrumbs?: BreadcrumbItem[] }>) {
    const [tabs, setTabs] = useState<Tab[]>([
        { id: 'dashboard', title: 'Main Dashboard', type: 'document', active: true }
    ]);

    const handleTabClose = (id: string) => {
        setTabs(prev => {
            const newTabs = prev.filter(t => t.id !== id);
            if (newTabs.length > 0 && prev.find(t => t.id === id)?.active) {
                newTabs[newTabs.length - 1].active = true;
            }
            return newTabs;
        });
    };

    const handleTabSelect = (id: string) => {
        setTabs(prev => prev.map(t => ({ ...t, active: t.id === id })));
    };

    const handleItemClick = (item: TreeItem) => {
        setTabs(prev => {
            const existing = prev.find(t => t.id === item.id);
            if (existing) {
                return prev.map(t => ({ ...t, active: t.id === item.id }));
            }
            return [...prev.map(t => ({ ...t, active: false })), { id: item.id, title: item.title, type: item.type === 'object' ? 'object' : item.type === 'asset' ? 'asset' : 'document', active: true }];
        });
    };

    return (
        <AppShell variant="sidebar">
            <AdminSidebar />
            <TreeSidebar onItemClick={handleItemClick} />
            <AppContent variant="sidebar" className="overflow-x-hidden flex flex-col p-0!">
                <AdminTabs tabs={tabs} onTabClose={handleTabClose} onTabSelect={handleTabSelect} />
                <div className="flex-1 overflow-auto p-6">
                    {children}
                </div>
            </AppContent>
        </AppShell>
    );
}
