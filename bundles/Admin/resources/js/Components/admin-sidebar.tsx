import { logout } from '@/routes';
import { dashboard } from '@/routes/admin';
import { type NavItem } from '@/types';
import { NavMain } from '@admin/Components/nav-main';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@admin/Components/ui/sidebar';
import { Link } from '@inertiajs/react';
import {
    BarChart3,
    Bell,
    Book,
    Box,
    ClipboardList,
    Clock,
    Database,
    Eye,
    FileJson,
    FileText,
    FileType,
    FileUp,
    GalleryHorizontal,
    Globe,
    HardDrive,
    HelpCircle,
    Image as ImageIcon,
    ImagePlus,
    Info,
    Languages,
    LayoutGrid,
    LineChart,
    ListTodo,
    LogOut,
    Mail,
    MessageSquareQuote,
    Palette,
    Power,
    Redo,
    Route,
    Search,
    SearchCode,
    Search as SearchIcon,
    Settings as SettingsIcon,
    ShieldCheck,
    StickyNote,
    Tags,
    Trash2,
    TrendingUp,
    User,
    Users,
    Wrench,
    XSquare,
} from 'lucide-react';
import PimlibreLogoIcon from './pimlibre-logo-icon';

const mainNavItems: NavItem[] = [
    {
        title: 'File',
        href: '#',
        icon: FileText,
        items: [
            {
                title: 'Dashboards',
                href: '#',
                icon: LayoutGrid,
                items: [{ title: 'Main Dashboard', href: dashboard().url }],
            },
            { title: 'Open Document', href: '#', icon: FileUp },
            { title: 'Open Asset', href: '#', icon: ImageIcon },
            { title: 'Open Data Object', href: '#', icon: Box },
            {
                title: 'Search & Replace Assignment',
                href: '#',
                icon: SearchCode,
            },
            { title: 'Recent Opened Elements', href: '#', icon: Clock },
            { title: 'Seemode', href: '#', icon: Eye },
            { title: 'Close all tabs', href: '#', icon: XSquare },
            {
                title: 'Help',
                href: '#',
                icon: HelpCircle,
                items: [{ title: 'Documentation', href: '#' }],
            },
            { title: 'ABOUT PIMLIBRE PLATFORM ®', href: '#', icon: Info },
        ],
    },
    {
        title: 'Extras',
        href: '#',
        icon: ListTodo,
        items: [
            { title: 'Glossary', href: '#', icon: Book },
            { title: 'Redirects', href: '#', icon: Redo },
            { title: 'Translations', href: '#', icon: Languages },
            { title: 'Recycle Bin', href: '#', icon: Trash2 },
            { title: 'Notes & Events', href: '#', icon: StickyNote },
            { title: 'GDPR Data Extractor', href: '#', icon: ShieldCheck },
            { title: 'Email', href: '#', icon: Mail },
            { title: 'Maintenance Mode', href: '#', icon: Power },
            { title: 'System Info & Tools', href: '#', icon: Wrench },
            { title: 'Application Logger', href: '#', icon: ListTodo },
        ],
    },
    {
        title: 'Marketing & Reports',
        href: '#',
        icon: TrendingUp,
        items: [
            { title: 'Reports', href: '#', icon: BarChart3 },
            { title: 'Custom Reports', href: '#', icon: LineChart },
            { title: 'SEO', href: '#', icon: SearchIcon },
        ],
    },
    {
        title: 'Settings',
        href: '#',
        icon: SettingsIcon,
        items: [
            { title: 'Document Types', href: '#', icon: FileType },
            { title: 'Predefined Properties', href: '#', icon: ClipboardList },
            { title: 'Predefined Asset Metadata', href: '#', icon: Database },
            { title: 'System Settings', href: '#', icon: SettingsIcon },
            { title: 'Appearance & Branding', href: '#', icon: Palette },
            { title: 'Website Settings', href: '#', icon: Globe },
            { title: 'Users / Roles', href: '#', icon: Users },
            { title: 'Thumbnails', href: '#', icon: ImagePlus },
            { title: 'Data Objects', href: '#', icon: FileJson },
            { title: 'Static Routes', href: '#', icon: Route },
            { title: 'Cache', href: '#', icon: HardDrive },
            {
                title: 'Admin Translations',
                href: '#',
                icon: MessageSquareQuote,
            },
            { title: 'Tag Configuration', href: '#', icon: Tags },
            { title: 'Icon Library', href: '#', icon: GalleryHorizontal },
        ],
    },
    {
        title: 'Search',
        href: '#',
        icon: Search,
    },
];

import { useAdminStore } from '../Stores/useAdminStore';

export function AdminSidebar({
    onNavClick,
    onCloseAllTabs,
}: {
    onNavClick?: (title: string) => void;
    onCloseAllTabs?: () => void;
}) {
    const store = useAdminStore();

    const handleNavClick = (title: string) => {
        if (onNavClick) {
            onNavClick(title);
        } else {
            store.addNavTab(title);
        }
    };

    const handleCloseAllTabs = () => {
        if (onCloseAllTabs) {
            onCloseAllTabs();
        } else {
            store.closeAllTabs();
        }
    };

    return (
        <Sidebar
            collapsible="none"
            className="h-svh! overflow-hidden border-r-0 bg-admin-sidebar-bg! text-admin-sidebar-foreground!"
            style={
                {
                    '--sidebar-width': '70px',
                } as React.CSSProperties
            }
        >
            <SidebarContent className="overflow-visible py-2 [&_[data-sidebar=menu-button]]:mx-auto [&_[data-sidebar=menu-button]]:size-[50px]! [&_[data-sidebar=menu-button]]:rounded-md! [&_[data-sidebar=menu-button]]:text-admin-sidebar-foreground! [&_[data-sidebar=menu-button]_span]:hidden [&_[data-sidebar=menu-button]_svg]:m-0 [&_[data-sidebar=menu-button]_svg]:size-[30px]! [&_[data-sidebar=menu-button]_svg]:shrink-0 [&_[data-sidebar=menu-item]]:px-0">
                <NavMain
                    items={mainNavItems}
                    forceIconMode
                    onNavClick={handleNavClick}
                    onCloseAllTabs={handleCloseAllTabs}
                />
            </SidebarContent>

            <SidebarFooter className="px-0 pt-0 pb-4 [&_[data-sidebar=menu-button]]:mx-auto [&_[data-sidebar=menu-button]]:size-[50px]! [&_[data-sidebar=menu-button]]:rounded-md! [&_[data-sidebar=menu-button]_span]:hidden [&_[data-sidebar=menu-button]_svg]:size-[30px]! [&_[data-sidebar=menu-item]]:px-0">
                <SidebarMenu className="gap-1">
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            tooltip="Notifications"
                            className="bg-green-600! text-white! hover:bg-green-500!"
                        >
                            <Bell className="size-[35px]!" />
                            <span>Notifications</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            tooltip="Profile"
                            className="bg-purple-600! text-white! hover:bg-purple-500!"
                            onClick={() => handleNavClick('Profile')}
                        >
                            <User className="size-[35px]!" />
                            <span>Profile</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            tooltip="Logout"
                            asChild
                            className="bg-purple-600! text-white! hover:bg-purple-500!"
                        >
                            <Link href={logout()} method="post" as="button">
                                <LogOut className="size-[35px]!" />
                                <span>Logout</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <div className="flex items-center justify-center">
                            <div className="flex aspect-square size-[50px] items-center justify-center rounded-md bg-purple-600">
                                <PimlibreLogoIcon className="size-[35px] fill-current text-white" />
                            </div>
                        </div>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
