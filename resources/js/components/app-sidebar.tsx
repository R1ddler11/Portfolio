import { Link } from '@inertiajs/react';
import {
    BadgeCheck,
    BookOpen,
    Contact,
    FolderGit2,
    FolderKanban,
    Globe,
    Home,
    LayoutGrid,
    ShoppingBag,
    Sparkles,
    Tags,
    UserRound,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Overview',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Public Site',
        href: '/',
        icon: Globe,
    },
];

const sectionNavItems: NavItem[] = [
    {
        title: 'Hero',
        href: '/dashboard#hero',
        icon: Home,
    },
    {
        title: 'Story Panels',
        href: '/dashboard#story-panels',
        icon: Sparkles,
    },
    {
        title: 'About & Lanyard',
        href: '/dashboard#about',
        icon: UserRound,
    },
    {
        title: 'About Skills',
        href: '/dashboard#skills',
        icon: Tags,
    },
    {
        title: 'Projects',
        href: '/dashboard#projects',
        icon: FolderKanban,
    },
    {
        title: 'Products',
        href: '/dashboard#products',
        icon: ShoppingBag,
    },
    {
        title: 'Certificates',
        href: '/dashboard#certificates',
        icon: BadgeCheck,
    },
    {
        title: 'Footer & Contact',
        href: '/dashboard#footer',
        icon: Contact,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href="/">
                                <Globe />
                                <span>Public Site</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain groupLabel="Overview" items={mainNavItems} />
                <NavMain groupLabel="Public Sections" items={sectionNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
