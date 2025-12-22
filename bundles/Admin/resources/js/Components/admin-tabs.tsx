import * as React from 'react';
import { X, FileText, ImageIcon, Box } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Tab {
    id: string;
    title: string;
    type: 'document' | 'asset' | 'object';
    active?: boolean;
}

interface AdminTabsProps {
    tabs: Tab[];
    onTabClose: (id: string) => void;
    onTabSelect: (id: string) => void;
}

export function AdminTabs({ tabs, onTabClose, onTabSelect }: AdminTabsProps) {
    const getIcon = (type: Tab['type']) => {
        switch (type) {
            case 'document':
                return <FileText className="size-4 text-blue-500" />;
            case 'asset':
                return <ImageIcon className="size-4 text-green-500" />;
            case 'object':
                return <Box className="size-4 text-orange-500" />;
            default:
                return null;
        }
    };

    return (
        <div className="flex h-10 w-full items-center bg-[#e0e0e0] border-b border-[#ccc] overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
                <div
                    key={tab.id}
                    onClick={() => onTabSelect(tab.id)}
                    className={cn(
                        "flex items-center h-full px-3 gap-2 border-r border-[#ccc] cursor-pointer text-sm transition-colors relative min-w-[120px] max-w-[200px]",
                        tab.active ? "bg-white border-t-2 border-t-blue-500" : "bg-[#f0f0f0] hover:bg-[#f8f8f8]"
                    )}
                >
                    {getIcon(tab.type)}
                    <span className="truncate flex-1">{tab.title}</span>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onTabClose(tab.id);
                        }}
                        className="p-0.5 hover:bg-gray-200 rounded"
                    >
                        <X className="size-3 text-gray-500" />
                    </button>
                </div>
            ))}
        </div>
    );
}
