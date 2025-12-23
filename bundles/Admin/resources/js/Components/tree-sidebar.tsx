import { cn } from '@/lib/utils';
import {
    Collapsible,
    CollapsibleContent,
} from '@admin/Components/ui/collapsible';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '@admin/Components/ui/dropdown-menu';
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuItem,
} from '@admin/Components/ui/sidebar';
import {
    ArrowRight,
    Box,
    ChevronRight,
    FileText,
    Folder,
    ImageIcon,
    LucideIcon,
    Plus,
} from 'lucide-react';
import * as React from 'react';

export interface TreeItem {
    id: string;
    title: string;
    type: 'folder' | 'page' | 'snippet' | 'link' | 'email' | 'object' | 'asset';
    children?: TreeItem[];
}

const documentData: TreeItem[] = [
    {
        id: 'd1',
        title: 'Home',
        type: 'page',
        children: [
            { id: 'd2', title: 'About Us', type: 'page' },
            { id: 'd3', title: 'Contact', type: 'page' },
        ],
    },
];

const assetData: TreeItem[] = [
    {
        id: 'a1',
        title: '/',
        type: 'folder',
        children: [{ id: 'a2', title: 'logo.png', type: 'asset' }],
    },
];

const objectData: TreeItem[] = [
    {
        id: 'o1',
        title: '/',
        type: 'folder',
        children: [{ id: 'o2', title: 'iPhone 15', type: 'object' }],
    },
];

function TreeSection({
    title,
    icon: Icon,
    data,
    onItemClick,
    isOpen,
    onOpenChange,
}: {
    title: string;
    icon: LucideIcon;
    data: TreeItem[];
    onItemClick: (item: TreeItem) => void;
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    return (
        <div
            className={cn(
                'flex min-h-0 flex-col transition-[flex] duration-300 ease-in-out',
                isOpen ? 'flex-1' : 'flex-none',
            )}
        >
            <SidebarGroup className="flex h-full min-h-0 flex-col p-0">
                <SidebarGroupLabel asChild className="p-0">
                    <button
                        onClick={() => onOpenChange(!isOpen)}
                        className="flex w-full shrink-0 items-center justify-between rounded-none border-b border-gray-200 bg-gray-50 px-4 py-6 text-black hover:bg-gray-100"
                    >
                        <div className="flex items-center gap-2">
                            <Icon className="size-5 text-gray-600" />
                            <span className="text-lg font-bold">{title}</span>
                        </div>
                        <ArrowRight
                            className={cn(
                                'size-4 transition-transform',
                                isOpen ? 'rotate-90' : '',
                            )}
                        />
                    </button>
                </SidebarGroupLabel>
                <div
                    className={cn(
                        'flex min-h-0 flex-col bg-white text-black',
                        isOpen ? 'flex-1' : 'h-0 overflow-hidden',
                    )}
                >
                    <SidebarGroupContent className="min-h-0 p-2">
                        <SidebarMenu>
                            {data.map((item) => (
                                <TreeItemNode
                                    key={item.id}
                                    item={item}
                                    onItemClick={onItemClick}
                                    isRoot={true}
                                    sectionOpen={isOpen}
                                />
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                    {isOpen && <div className="min-h-0 flex-1 overflow-auto" />}
                </div>
            </SidebarGroup>
        </div>
    );
}

function TreeItemNode({
    item,
    onItemClick,
    isRoot = false,
    sectionOpen = true,
}: {
    item: TreeItem;
    onItemClick: (item: TreeItem) => void;
    isRoot?: boolean;
    sectionOpen?: boolean;
}) {
    const [isOpen, setIsOpen] = React.useState(isRoot);

    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = hasChildren && isOpen && sectionOpen;

    const handleDragStart = (e: React.DragEvent) => {
        if (isRoot) {
            e.preventDefault();
            return;
        }
        e.dataTransfer.setData(
            'application/pimlibre-item',
            JSON.stringify(item),
        );
    };

    const handleDragOver = (e: React.DragEvent) => {
        if (isRoot) {
            return;
        }
        e.preventDefault();
        e.currentTarget.classList.add('bg-blue-200');
    };

    const handleDragLeave = (e: React.DragEvent) => {
        if (isRoot) {
            return;
        }
        e.currentTarget.classList.remove('bg-blue-200');
    };

    const handleDrop = (e: React.DragEvent) => {
        if (isRoot) {
            return;
        }
        e.preventDefault();
        e.currentTarget.classList.remove('bg-blue-200');
        const data = e.dataTransfer.getData('application/pimlibre-item');
        if (data) {
            const draggedItem = JSON.parse(data);
            console.log(`Dropped ${draggedItem.title} onto ${item.title}`);
        }
    };

    return (
        <SidebarMenuItem>
            <div className="group/item flex items-center">
                {hasChildren ? (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsOpen(!isOpen);
                        }}
                        className="rounded p-1 hover:bg-gray-100"
                    >
                        <ChevronRight
                            className={`size-3 text-black/50 transition-transform ${isOpen ? 'rotate-90' : ''}`}
                        />
                    </button>
                ) : (
                    <div className="w-5" />
                )}

                <ContextMenuWrapper>
                    <div
                        draggable={!isRoot}
                        onDragStart={handleDragStart}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => {
                            onItemClick(item);
                        }}
                        className={`flex flex-1 cursor-pointer items-center gap-1 rounded px-1 py-1 text-sm hover:bg-gray-100`}
                    >
                        {item.type === 'folder' ? (
                            <Folder className="size-4 fill-yellow-500 text-yellow-500" />
                        ) : item.type === 'asset' ? (
                            <ImageIcon className="size-4 text-green-500" />
                        ) : item.type === 'object' ? (
                            <Box className="size-4 text-orange-500" />
                        ) : (
                            <FileText className="size-4 text-blue-500" />
                        )}
                        <span>{item.title}</span>
                    </div>
                </ContextMenuWrapper>
            </div>

            {hasChildren && (
                <Collapsible open={isExpanded}>
                    <CollapsibleContent className="ml-4 border-l border-gray-200 pl-2">
                        <SidebarMenu>
                            {item.children?.map((child) => (
                                <TreeItemNode
                                    key={child.id}
                                    item={child}
                                    onItemClick={onItemClick}
                                    sectionOpen={sectionOpen}
                                />
                            ))}
                        </SidebarMenu>
                    </CollapsibleContent>
                </Collapsible>
            )}
        </SidebarMenuItem>
    );
}

function ContextMenuWrapper({ children }: { children: React.ReactElement<React.HTMLAttributes<HTMLElement>> }) {
    const [open, setOpen] = React.useState(false);
    const [position, setPosition] = React.useState({ x: 0, y: 0 });

    const onContextMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        setPosition({ x: e.clientX, y: e.clientY });
        setOpen(true);
    };

    return (
        <>
            {React.cloneElement(children, {
                onContextMenu: (e: React.MouseEvent) => {
                    onContextMenu(e);
                },
            } as React.HTMLAttributes<HTMLElement>)}

            <DropdownMenu open={open} onOpenChange={setOpen}>
                <div
                    style={{
                        position: 'fixed',
                        left: position.x,
                        top: position.y,
                        width: 1,
                        height: 1,
                        visibility: 'hidden',
                    }}
                >
                    <DropdownMenuTrigger />
                </div>
                <DropdownMenuContent
                    align="start"
                    className="w-56"
                    onCloseAutoFocus={(e) => e.preventDefault()}
                >
                    <DropdownMenuSub>
                        <DropdownMenuSubTrigger>
                            <Plus className="mr-2 h-4 w-4" />
                            <span>Add Page</span>
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent>
                            <DropdownMenuItem>Standard Page</DropdownMenuItem>
                            <DropdownMenuItem>Content Page</DropdownMenuItem>
                        </DropdownMenuSubContent>
                    </DropdownMenuSub>
                    <DropdownMenuSub>
                        <DropdownMenuSubTrigger>
                            <Plus className="mr-2 h-4 w-4" />
                            <span>Add Snippet</span>
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent>
                            <DropdownMenuItem>Banner</DropdownMenuItem>
                            <DropdownMenuItem>Footer</DropdownMenuItem>
                        </DropdownMenuSubContent>
                    </DropdownMenuSub>
                    <DropdownMenuItem>
                        <Plus className="mr-2 h-4 w-4" />
                        <span>Add Link</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                        <Folder className="mr-2 h-4 w-4" />
                        <span>Add Folder</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                        <span>Copy</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <span>Cut</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <span>Rename</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <span className="text-red-600">Delete</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                        <span>Refresh</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </>
    );
}

import { useAdminStore, type TreeItem } from '../Stores/useAdminStore';

interface TreeSidebarProps {
    onItemClick?: (item: TreeItem) => void;
}

export function TreeSidebar({ onItemClick }: TreeSidebarProps) {
    const addTab = useAdminStore((state) => state.addTab);
    const [openSection, setOpenSection] = React.useState<string | null>(
        'Documents',
    );

    const handleOpenChange = (title: string) => (open: boolean) => {
        setOpenSection(open ? title : null);
    };

    const handleItemClick = (item: TreeItem) => {
        if (onItemClick) {
            onItemClick(item);
        } else {
            addTab(item);
        }
    };

    return (
        <Sidebar
            collapsible="none"
            className="h-svh border-r border-gray-200 bg-white text-black"
            style={
                {
                    '--sidebar-width': '300px',
                } as React.CSSProperties
            }
        >
            <SidebarContent className="flex h-full flex-col gap-0 overflow-hidden border-r border-gray-200 bg-white p-0">
                <TreeSection
                    title="Documents"
                    icon={FileText}
                    data={documentData}
                    onItemClick={handleItemClick}
                    isOpen={openSection === 'Documents'}
                    onOpenChange={handleOpenChange('Documents')}
                />
                <TreeSection
                    title="Assets"
                    icon={ImageIcon}
                    data={assetData}
                    onItemClick={handleItemClick}
                    isOpen={openSection === 'Assets'}
                    onOpenChange={handleOpenChange('Assets')}
                />
                <TreeSection
                    title="Data Objects"
                    icon={Box}
                    data={objectData}
                    onItemClick={handleItemClick}
                    isOpen={openSection === 'Data Objects'}
                    onOpenChange={handleOpenChange('Data Objects')}
                />
            </SidebarContent>
        </Sidebar>
    );
}
