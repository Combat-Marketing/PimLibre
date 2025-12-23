import { create } from 'zustand';
import * as React from 'react';
import { FolderView } from '../Components/folder-view';

export interface TreeItem {
    id: string;
    title: string;
    type: 'folder' | 'page' | 'snippet' | 'link' | 'email' | 'object' | 'asset';
    children?: TreeItem[];
}

export interface Tab {
    id: string;
    title: string;
    type: 'document' | 'asset' | 'object' | 'dashboard' | 'other' | 'profile';
    active: boolean;
    content?: React.ReactNode;
}

interface AdminState {
    tabs: Tab[];
    addTab: (item: TreeItem) => void;
    addNavTab: (title: string) => void;
    selectTab: (id: string) => void;
    closeTab: (id: string) => void;
    closeAllTabs: () => void;
}

export const useAdminStore = create<AdminState>((set) => ({
    tabs: [
        {
            id: 'dashboard',
            title: 'Main Dashboard',
            type: 'dashboard',
            active: true,
        },
    ],

    addTab: (item) =>
        set((state) => {
            const existing = state.tabs.find((t) => t.id === item.id);
            if (existing) {
                return {
                    tabs: state.tabs.map((t) => ({
                        ...t,
                        active: t.id === item.id,
                    })),
                };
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

            return {
                tabs: [
                    ...state.tabs.map((t) => ({ ...t, active: false })),
                    {
                        id: item.id,
                        title: item.title,
                        type,
                        active: true,
                        content,
                    },
                ],
            };
        }),

    addNavTab: (title) =>
        set((state) => {
            if (title === 'Main Dashboard') {
                const existing = state.tabs.find((t) => t.id === 'dashboard');
                if (existing) {
                    return {
                        tabs: state.tabs.map((t) => ({
                            ...t,
                            active: t.id === 'dashboard',
                        })),
                    };
                }
                return {
                    tabs: [
                        ...state.tabs.map((t) => ({ ...t, active: false })),
                        {
                            id: 'dashboard',
                            title: 'Main Dashboard',
                            type: 'dashboard',
                            active: true,
                        },
                    ],
                };
            }

            if (title === 'Profile') {
                const existing = state.tabs.find((t) => t.id === 'profile');
                if (existing) {
                    return {
                        tabs: state.tabs.map((t) => ({
                            ...t,
                            active: t.id === 'profile',
                        })),
                    };
                }
                return {
                    tabs: [
                        ...state.tabs.map((t) => ({ ...t, active: false })),
                        {
                            id: 'profile',
                            title: 'Profile settings',
                            type: 'profile',
                            active: true,
                        },
                    ],
                };
            }

            const id = `nav-${title.toLowerCase().replace(/\s+/g, '-')}`;
            const existing = state.tabs.find((t) => t.id === id);
            if (existing) {
                return {
                    tabs: state.tabs.map((t) => ({ ...t, active: t.id === id })),
                };
            }
            return {
                tabs: [
                    ...state.tabs.map((t) => ({ ...t, active: false })),
                    {
                        id,
                        title,
                        type: 'other',
                        active: true,
                        content: <div className="p-4">Demo tab for {title}</div>,
                    },
                ],
            };
        }),

    selectTab: (id) =>
        set((state) => ({
            tabs: state.tabs.map((t) => ({ ...t, active: t.id === id })),
        })),

    closeTab: (id) =>
        set((state) => {
            const newTabs = state.tabs.filter((t) => t.id !== id);
            if (
                newTabs.length > 0 &&
                state.tabs.find((t) => t.id === id)?.active
            ) {
                newTabs[newTabs.length - 1].active = true;
            }
            return { tabs: newTabs };
        }),

    closeAllTabs: () => set({ tabs: [] }),
}));
