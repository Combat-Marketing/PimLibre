import { resolveUrl } from '@/lib/utils';
import { type NavItem } from '@/types';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@admin/Components/ui/collapsible';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '@admin/Components/ui/dropdown-menu';
import {
    SidebarGroup,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    useSidebar,
} from '@admin/Components/ui/sidebar';
import { Link, usePage } from '@inertiajs/react';

import { useAdminStore } from '../Stores/useAdminStore';

export function NavMain({
    items = [],
    forceIconMode = false,
    onNavClick,
    onCloseAllTabs,
}: {
    items: NavItem[];
    forceIconMode?: boolean;
    onNavClick?: (title: string) => void;
    onCloseAllTabs?: () => void;
}) {
    const page = usePage();
    const { state } = useSidebar();
    const isIconMode = forceIconMode || state === 'collapsed';
    const store = useAdminStore();

    const handleItemClick = (e: React.MouseEvent, item: NavItem) => {
        if (item.title === 'Close all tabs') {
            e.preventDefault();
            if (onCloseAllTabs) {
                onCloseAllTabs();
            } else {
                store.closeAllTabs();
            }
            return;
        }
        if (item.title !== 'Search') {
            e.preventDefault();
            if (onNavClick) {
                onNavClick(item.title);
            } else {
                store.addNavTab(item.title);
            }
        }
    };

    const renderDropdownItems = (navItems: NavItem[]) => {
        return navItems.map((subItem) => {
            if (subItem.items && subItem.items.length > 0) {
                return (
                    <DropdownMenuSub key={subItem.title}>
                        <DropdownMenuSubTrigger className="relative z-10 cursor-pointer rounded-none border-b border-admin-border/50 px-4 py-3 hover:bg-admin-bg-hover focus:bg-admin-bg-hover focus:text-admin-text data-[state=open]:bg-admin-bg-hover">
                            <div className="flex w-full items-center gap-3">
                                {subItem.icon ? (
                                    <subItem.icon className="size-4 text-admin-sidebar-item" />
                                ) : (
                                    <div className="size-4" />
                                )}
                                <span className="flex-1 text-[11px] font-medium tracking-wider text-admin-sidebar-item uppercase">
                                    {subItem.title}
                                </span>
                            </div>
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="z-[101] min-w-56 border-none bg-admin-bg p-0 text-admin-text shadow-lg">
                            {renderDropdownItems(subItem.items)}
                        </DropdownMenuSubContent>
                    </DropdownMenuSub>
                );
            }

            return (
                <DropdownMenuItem
                    key={subItem.title}
                    asChild
                    className="relative z-10 cursor-pointer rounded-none border-b border-admin-border/50 px-4 py-3 last:border-0 hover:bg-admin-bg-hover focus:bg-admin-bg-hover focus:text-admin-text"
                >
                    <Link
                        href={subItem.href}
                        className="flex items-center gap-3"
                        onClick={(e) => handleItemClick(e, subItem)}
                    >
                        {subItem.icon ? (
                            <subItem.icon className="size-4 text-admin-sidebar-item" />
                        ) : (
                            <div className="size-4" />
                        )}
                        <span className="flex-1 text-[11px] font-medium tracking-wider text-admin-sidebar-item uppercase">
                            {subItem.title}
                        </span>
                    </Link>
                </DropdownMenuItem>
            );
        });
    };

    return (
        <SidebarGroup className="p-0">
            <SidebarMenu className="gap-0">
                {items.map((item) => {
                    if (!item.items || item.items.length === 0) {
                        return (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton
                                    className="hover:bg-admin-bg-hover"
                                    asChild
                                    isActive={page.url.startsWith(
                                        resolveUrl(item.href),
                                    )}
                                    tooltip={{ children: item.title }}
                                >
                                    <Link
                                        href={item.href}
                                        prefetch
                                        onClick={(e) =>
                                            handleItemClick(e, item)
                                        }
                                    >
                                        {item.icon && <item.icon />}
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        );
                    }

                    if (isIconMode) {
                        return (
                            <SidebarMenuItem key={item.title}>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <SidebarMenuButton className="hover:bg-admin-bg-hover"
                                            tooltip={{ children: item.title }}
                                        >
                                            {item.icon && <item.icon />}
                                            <span>{item.title}</span>
                                        </SidebarMenuButton>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        side="right"
                                        align="start"
                                        sideOffset={16}
                                        className="z-[100] min-w-56 overflow-visible border-none bg-admin-bg p-0 text-admin-sidebar-item shadow-lg"
                                    >
                                        <div className="absolute top-4 -left-1 size-3 rotate-45 bg-admin-bg" />
                                        {renderDropdownItems(item.items)}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </SidebarMenuItem>
                        );
                    }

                    return (
                        <Collapsible
                            key={item.title}
                            asChild
                            defaultOpen={item.isActive}
                            className="group/collapsible"
                        >
                            <SidebarMenuItem>
                                <CollapsibleTrigger asChild>
                                    <SidebarMenuButton
                                        tooltip={{ children: item.title }}
                                    >
                                        {item.icon && <item.icon />}
                                        <span>{item.title}</span>
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>
                                <CollapsibleContent>
                                    <SidebarMenuSub>
                                        {item.items?.map((subItem) => (
                                            <SidebarMenuSubItem
                                                key={subItem.title}
                                            >
                                                <SidebarMenuSubButton
                                                    asChild
                                                    isActive={page.url.startsWith(
                                                        resolveUrl(
                                                            subItem.href,
                                                        ),
                                                    )}
                                                >
                                                    <Link
                                                        href={subItem.href}
                                                        onClick={(e) =>
                                                            handleItemClick(
                                                                e,
                                                                subItem,
                                                            )
                                                        }
                                                    >
                                                        <span>
                                                            {subItem.title}
                                                        </span>
                                                    </Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        ))}
                                    </SidebarMenuSub>
                                </CollapsibleContent>
                            </SidebarMenuItem>
                        </Collapsible>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}
