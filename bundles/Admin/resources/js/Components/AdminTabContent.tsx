import { Save } from 'lucide-react';
import * as React from 'react';
import { Button } from './ui/Button';

interface AdminTabContentProps {
    title: string;
    children: React.ReactNode;
    showSave?: boolean;
}

export function AdminTabContent({
    title,
    children,
    showSave = true,
}: AdminTabContentProps) {
    return (
        <div className="flex h-full flex-col bg-white">
            <div className="flex shrink-0 items-center justify-between border-b bg-gray-50 px-4 py-2">
                <h2 className="text-sm font-semibold">{title}</h2>
                <div className="flex items-center gap-2">
                    {showSave && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="h-8 gap-1.5"
                        >
                            <Save className="size-4" />
                            Save
                        </Button>
                    )}
                </div>
            </div>
            <div className="min-h-0 flex-1 overflow-auto p-6">{children}</div>
        </div>
    );
}
