import { cn } from '@/lib/utils';
import { LayoutGrid, List } from 'lucide-react';
import * as React from 'react';
import { Button } from './ui/button';

interface FolderViewProps {
    title: string;
    type: 'asset' | 'object';
}

export function FolderView({ title, type }: FolderViewProps) {
    const [view, setView] = React.useState<'grid' | 'list'>('grid');

    const items = Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        name: `${type === 'asset' ? 'Asset' : 'Object'} ${i + 1}`,
        updatedAt: '2025-12-22 16:00',
    }));

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b pb-4">
                <h3 className="text-lg font-medium">{title}</h3>
                <div className="flex items-center gap-2">
                    <Button
                        variant={view === 'grid' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setView('grid')}
                        className="h-8 w-8 p-0"
                    >
                        <LayoutGrid className="size-4" />
                    </Button>
                    <Button
                        variant={view === 'list' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setView('list')}
                        className="h-8 w-8 p-0"
                    >
                        <List className="size-4" />
                    </Button>
                </div>
                <div className="text-sm text-gray-500">
                    {items.length} items
                </div>
            </div>

            {view === 'grid' ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border bg-white p-4 transition-colors hover:bg-gray-50"
                        >
                            <div
                                className={cn(
                                    'flex aspect-square w-full items-center justify-center rounded bg-gray-100',
                                    type === 'asset'
                                        ? 'text-green-500'
                                        : 'text-orange-500',
                                )}
                            >
                                {type === 'asset' ? 'IMG' : 'OBJ'}
                            </div>
                            <span className="w-full truncate text-center text-xs font-medium">
                                {item.name}
                            </span>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="rounded-md border bg-white">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-gray-50 font-medium">
                            <tr>
                                <th className="px-4 py-2">Name</th>
                                <th className="px-4 py-2">Type</th>
                                <th className="px-4 py-2">Last Updated</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => (
                                <tr
                                    key={item.id}
                                    className="cursor-pointer border-b last:border-0 hover:bg-gray-50"
                                >
                                    <td className="px-4 py-2 font-medium">
                                        {item.name}
                                    </td>
                                    <td className="px-4 py-2 text-gray-500 capitalize">
                                        {type}
                                    </td>
                                    <td className="px-4 py-2 text-gray-500">
                                        {item.updatedAt}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
