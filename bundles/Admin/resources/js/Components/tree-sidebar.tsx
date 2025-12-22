import * as React from 'react';
import { FileText, ImageIcon, Box, Plus, Folder, ArrowRight, LucideIcon, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@admin/Components/ui/sidebar';
import { Collapsible, CollapsibleContent } from '@admin/Components/ui/collapsible';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
} from '@admin/Components/ui/dropdown-menu';

export interface TreeItem {
    id: string;
    title: string;
    type: 'folder' | 'page' | 'snippet' | 'link' | 'email' | 'object' | 'asset';
    children?: TreeItem[];
}

const documentData: TreeItem[] = [
    {
        id: '1',
        title: 'Home',
        type: 'page',
        children: [
            { id: '2', title: 'About Us', type: 'page' },
            { id: '3', title: 'Contact', type: 'page' },
        ],
    },
];

const assetData: TreeItem[] = [
    {
        id: '1',
        title: '/',
        type: 'folder',
        children: [
            { id: 'a2', title: 'logo.png', type: 'asset' },
        ],
    },
];

const objectData: TreeItem[] = [
    {
        id: '1',
        title: '/',
        type: 'folder',
        children: [
            { id: 'o2', title: 'iPhone 15', type: 'object' },
        ],
    },
];

function TreeSection({ title, icon: Icon, data, onItemClick, isOpen, onOpenChange }: { title: string, icon: LucideIcon, data: TreeItem[], onItemClick: (item: TreeItem) => void, isOpen: boolean, onOpenChange: (open: boolean) => void }) {
    return (
        <div className={cn(
            "flex flex-col min-h-0 transition-[flex] duration-300 ease-in-out",
            isOpen ? "flex-1" : "flex-none"
        )}>
            <SidebarGroup className="p-0 flex flex-col min-h-0 h-full">
                <SidebarGroupLabel asChild className="p-0">
                    <SidebarMenuButton
                        onClick={() => onOpenChange(!isOpen)}
                        className="flex items-center justify-between w-full px-4 py-6 bg-[#2d2d2d] hover:bg-[#3d3d3d] text-white rounded-none border-b border-[#3d3d3d] shrink-0"
                    >
                        <div className="flex items-center gap-2">
                            <Icon className="size-5" />
                            <span className="font-bold text-lg">{title}</span>
                        </div>
                        <ArrowRight className={cn("size-4 transition-transform", isOpen ? "rotate-90" : "")} />
                    </SidebarMenuButton>
                </SidebarGroupLabel>
                <div className={cn("bg-[#f0f0f0] text-black flex flex-col min-h-0", isOpen ? "flex-1" : "h-0 overflow-hidden")}>
                    <SidebarGroupContent className="p-2 min-h-0">
                        <SidebarMenu>
                            {data.map((item) => (
                                <TreeItemNode key={item.id} item={item} onItemClick={onItemClick} isRoot={true} sectionOpen={isOpen} />
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                    {isOpen && <div className="flex-1 min-h-0 overflow-auto" />}
                </div>
            </SidebarGroup>
        </div>
    );
}

function TreeItemNode({ item, onItemClick, isRoot = false, sectionOpen = true }: { item: TreeItem, onItemClick: (item: TreeItem) => void, isRoot?: boolean, sectionOpen?: boolean }) {
    const [isOpen, setIsOpen] = React.useState(isRoot);

    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = hasChildren && isOpen && sectionOpen;

    const handleDragStart = (e: React.DragEvent) => {
        if (isRoot) {
            e.preventDefault();
            return;
        }
        e.dataTransfer.setData('application/pimlibre-item', JSON.stringify(item));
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
            <div className="flex items-center group/item">
                {hasChildren ? (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsOpen(!isOpen);
                        }}
                        className="p-1 hover:bg-gray-200 rounded"
                    >
                        <ChevronRight className={`size-3 text-gray-500 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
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
                        onClick={() => onItemClick(item)}
                        className={`flex items-center gap-1 py-1 px-1 flex-1 rounded text-sm ${isRoot ? 'cursor-default' : 'cursor-pointer hover:bg-blue-100'}`}
                    >
                         {item.type === 'folder' ? (
                            <Folder className="size-4 text-yellow-500 fill-yellow-500" />
                        ) : (
                            <FileText className="size-4 text-blue-500" />
                        )}
                        <span>{item.title}</span>
                    </div>
                </ContextMenuWrapper>
            </div>

            {hasChildren && (
                <Collapsible open={isExpanded}>
                    <CollapsibleContent className="ml-4 border-l border-gray-300 pl-2">
                        {item.children?.map((child) => (
                            <TreeItemNode key={child.id} item={child} onItemClick={onItemClick} sectionOpen={sectionOpen} />
                        ))}
                    </CollapsibleContent>
                </Collapsible>
            )}
        </SidebarMenuItem>
    );
}

function ContextMenuWrapper({ children }: { children: React.ReactElement }) {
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
            })}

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

interface TreeSidebarProps {
    onItemClick: (item: TreeItem) => void;
}

export function TreeSidebar({ onItemClick }: TreeSidebarProps) {
    const [openSection, setOpenSection] = React.useState<string | null>('Documents');

    const handleOpenChange = (title: string) => (open: boolean) => {
        setOpenSection(open ? title : null);
    };

    return (
        <Sidebar
            collapsible="none"
            className="h-svh border-r border-[#ccc] bg-[#f0f0f0]"
            style={
                {
                    '--sidebar-width': '300px',
                    '--sidebar-background': '#f0f0f0',
                    '--sidebar-foreground': '#000000',
                } as React.CSSProperties
            }
        >
            <SidebarContent className="p-0 gap-0 flex flex-col h-full overflow-hidden">
                <TreeSection
                    title="Documents"
                    icon={FileText}
                    data={documentData}
                    onItemClick={onItemClick}
                    isOpen={openSection === 'Documents'}
                    onOpenChange={handleOpenChange('Documents')}
                />
                <TreeSection
                    title="Assets"
                    icon={ImageIcon}
                    data={assetData}
                    onItemClick={onItemClick}
                    isOpen={openSection === 'Assets'}
                    onOpenChange={handleOpenChange('Assets')}
                />
                <TreeSection
                    title="Data Objects"
                    icon={Box}
                    data={objectData}
                    onItemClick={onItemClick}
                    isOpen={openSection === 'Data Objects'}
                    onOpenChange={handleOpenChange('Data Objects')}
                />
            </SidebarContent>
        </Sidebar>
    );
}
