import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@admin/Components/ui/collapsible';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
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
import { resolveUrl } from '@/lib/utils';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';

export function NavMain({ items = [], forceIconMode = false }: { items: NavItem[]; forceIconMode?: boolean }) {
    const page = usePage();
    const { state } = useSidebar();
    const isIconMode = forceIconMode || state === 'collapsed';

    const renderDropdownItems = (navItems: NavItem[]) => {
        return navItems.map((subItem) => {
            if (subItem.items && subItem.items.length > 0) {
                return (
                    <DropdownMenuSub key={subItem.title}>
                        <DropdownMenuSubTrigger className="cursor-pointer rounded-none border-b border-white/5 px-4 py-3 hover:bg-white/10 focus:bg-white/10 focus:text-white relative z-10 data-[state=open]:bg-white/10">
                            <div className="flex w-full items-center gap-3">
                                {subItem.icon ? <subItem.icon className="size-4 text-white" /> : <div className="size-4" />}
                                <span className="flex-1 text-[11px] font-medium uppercase tracking-wider text-white">{subItem.title}</span>
                                <ChevronRight className="size-4 text-white opacity-50" />
                            </div>
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="min-w-56 border-none bg-[#1d1d1d] p-0 text-white shadow-lg z-[101]">
                            {renderDropdownItems(subItem.items)}
                        </DropdownMenuSubContent>
                    </DropdownMenuSub>
                );
            }

            return (
                <DropdownMenuItem key={subItem.title} asChild className="cursor-pointer rounded-none border-b border-white/5 px-4 py-3 last:border-0 hover:bg-white/10 focus:bg-white/10 focus:text-white relative z-10">
                    <Link href={subItem.href} className="flex items-center gap-3">
                        {subItem.icon ? <subItem.icon className="size-4 text-white" /> : <div className="size-4" />}
                        <span className="flex-1 text-[11px] font-medium uppercase tracking-wider text-white">{subItem.title}</span>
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
                                    asChild
                                    isActive={page.url.startsWith(resolveUrl(item.href))}
                                    tooltip={{ children: item.title }}
                                >
                                    <Link href={item.href} prefetch>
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
                                        <SidebarMenuButton tooltip={{ children: item.title }}>
                                            {item.icon && <item.icon />}
                                            <span>{item.title}</span>
                                        </SidebarMenuButton>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        side="right"
                                        align="start"
                                        sideOffset={16}
                                        className="min-w-56 border-none bg-[#1d1d1d] p-0 text-white shadow-lg overflow-visible z-[100]"
                                    >
                                        <div className="absolute -left-1 top-4 size-3 rotate-45 bg-[#1d1d1d]" />
                                        {renderDropdownItems(item.items)}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </SidebarMenuItem>
                        );
                    }

                    return (
                        <Collapsible key={item.title} asChild defaultOpen={item.isActive} className="group/collapsible">
                            <SidebarMenuItem>
                                <CollapsibleTrigger asChild>
                                    <SidebarMenuButton tooltip={{ children: item.title }}>
                                        {item.icon && <item.icon />}
                                        <span>{item.title}</span>
                                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 group-data-[collapsible=icon]:hidden" />
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>
                                <CollapsibleContent>
                                    <SidebarMenuSub>
                                        {item.items?.map((subItem) => (
                                            <SidebarMenuSubItem key={subItem.title}>
                                                <SidebarMenuSubButton
                                                    asChild
                                                    isActive={page.url.startsWith(resolveUrl(subItem.href))}
                                                >
                                                    <Link href={subItem.href}>
                                                        <span>{subItem.title}</span>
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
