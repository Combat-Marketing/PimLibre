import { cn } from '@/lib/utils';
import {
    Box,
    FileText,
    ImageIcon,
    LayoutGrid,
    Menu,
    User,
    X,
} from 'lucide-react';

interface Tab {
    id: string;
    title: string;
    type: 'document' | 'asset' | 'object' | 'dashboard' | 'other' | 'profile';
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
            case 'dashboard':
                return <LayoutGrid className="size-4 text-purple-500" />;
            case 'profile':
                return <User className="size-4 text-indigo-500" />;
            case 'other':
                return <Menu className="size-4 text-gray-500" />;
            default:
                return null;
        }
    };

    const handleMouseDown = (e: React.MouseEvent, id: string) => {
        if (e.button === 1) {
            // Middle click
            e.preventDefault();
            onTabClose(id);
        }
    };

    return (
        <div className="no-scrollbar flex h-10 w-full items-center overflow-x-auto border-b border-[#ccc] bg-[#e0e0e0]">
            {tabs.map((tab) => (
                <div
                    key={tab.id}
                    onClick={() => onTabSelect(tab.id)}
                    onMouseDown={(e) => handleMouseDown(e, tab.id)}
                    className={cn(
                        'relative flex h-full max-w-[200px] min-w-[120px] cursor-pointer items-center gap-2 border-r border-[#ccc] px-3 text-sm transition-colors',
                        tab.active
                            ? 'border-t-2 border-t-blue-500 bg-white'
                            : 'bg-[#f0f0f0] hover:bg-[#f8f8f8]',
                    )}
                >
                    {getIcon(tab.type)}
                    <span className="flex-1 truncate">{tab.title}</span>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onTabClose(tab.id);
                        }}
                        className="rounded p-0.5 hover:bg-gray-200"
                    >
                        <X className="size-3 text-gray-500" />
                    </button>
                </div>
            ))}
        </div>
    );
}
