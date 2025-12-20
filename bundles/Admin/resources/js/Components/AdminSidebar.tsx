import { NavMain } from '@/components/nav-main';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { logout } from '@/routes';
import { dashboard } from '@/routes/admin';
import { edit } from '@/routes/profile';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import {
    Bell,
    FileText,
    LayoutGrid,
    FileUp,
    Image as ImageIcon,
    Box,
    SearchCode,
    Clock,
    Eye,
    XSquare,
    HelpCircle,
    Info,
    Book,
    Redo,
    Languages,
    Trash2,
    StickyNote,
    ShieldCheck,
    Mail,
    Power,
    Wrench,
    ListTodo,
    BarChart3,
    LineChart,
    Search as SearchIcon,
    Settings as SettingsIcon,
    FileType,
    ClipboardList,
    Database,
    Palette,
    Globe,
    Users,
    ImagePlus,
    FileJson,
    Route,
    HardDrive,
    MessageSquareQuote,
    Tags,
    GalleryHorizontal,
    Search,
    TrendingUp,
    User,
    LogOut,
} from 'lucide-react';
import AppLogoIcon from '../../../../../resources/js/components/app-logo-icon';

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
            { title: 'Search & Replace Assignment', href: '#', icon: SearchCode },
            { title: 'Recent Opened Elements', href: '#', icon: Clock },
            { title: 'Seemode', href: '#', icon: Eye },
            { title: 'Close all tabs', href: '#', icon: XSquare },
            { title: 'Help', href: '#', icon: HelpCircle, items: [{ title: 'Documentation', href: '#' }] },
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
            { title: 'Admin Translations', href: '#', icon: MessageSquareQuote },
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

export function AdminSidebar() {
    return (
        <Sidebar
            collapsible="none"
            className="h-svh! overflow-hidden border-r-0"
            style={
                {
                    '--sidebar-width': '70px',
                    '--sidebar-background': '#1a1a1a',
                    '--sidebar-foreground': '#ffffff',
                } as React.CSSProperties
            }
        >
            <SidebarHeader className="h-[70px] flex-col items-center justify-center p-0">
                <SidebarMenu className="gap-0">
                    <SidebarMenuItem className="flex justify-center">
                        <SidebarMenuButton size="lg" asChild className="size-[50px]! p-0! hover:bg-transparent!">
                            <Link href={dashboard()} prefetch className="flex items-center justify-center">
                                <div className="flex aspect-square size-[50px] items-center justify-center">
                                    <AppLogoIcon className="size-[35px] fill-current text-white" />
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="py-2 [&_[data-sidebar=menu-button]]:mx-auto [&_[data-sidebar=menu-button]]:size-[50px]! [&_[data-sidebar=menu-button]_svg]:size-[30px]! [&_[data-sidebar=menu-button]_span]:hidden [&_[data-sidebar=menu-button]_svg]:shrink-0 [&_[data-sidebar=menu-button]_svg]:m-0 [&_[data-sidebar=menu-item]]:px-0 [&_[data-sidebar=menu-button]]:text-white! [&_[data-sidebar=menu-button][data-active=true]]:bg-white! [&_[data-sidebar=menu-button][data-active=true]]:text-black! [&_[data-sidebar=menu-button]]:rounded-md! overflow-visible">
                <NavMain items={mainNavItems} forceIconMode />
            </SidebarContent>

            <SidebarFooter className="pb-4 pt-0 px-0 [&_[data-sidebar=menu-button]]:mx-auto [&_[data-sidebar=menu-button]]:size-[50px]! [&_[data-sidebar=menu-button]_svg]:size-[30px]! [&_[data-sidebar=menu-button]_span]:hidden [&_[data-sidebar=menu-item]]:px-0 [&_[data-sidebar=menu-button]]:rounded-md!">
                <SidebarMenu className="gap-1">
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip="Notifications" className="bg-[#2d8a39]! hover:bg-[#3ca049]! text-white!">
                            <Bell className="size-[35px]!" />
                            <span>Notifications</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip="Profile" asChild className="bg-[#7b46d1]! hover:bg-[#8e5ae0]! text-white!">
                            <Link href={edit()} prefetch>
                                <User className="size-[35px]!" />
                                <span>Profile</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip="Logout" asChild className="bg-[#7b46d1]! hover:bg-[#8e5ae0]! text-white!">
                            <Link href={logout()} method="post" as="button">
                                <LogOut className="size-[35px]!" />
                                <span>Logout</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <div className="flex items-center justify-center">
                            <div className="flex aspect-square size-[50px] items-center justify-center rounded-md bg-[#7b46d1]">
                                <AppLogoIcon className="size-[35px] fill-current text-white" />
                            </div>
                        </div>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
