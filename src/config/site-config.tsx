import { ReactNode } from 'react'
import {
    Users,
    HouseIcon,
    CalendarDaysIcon,
    HandshakeIcon,
    CalendarCogIcon,
    UserCogIcon,
    SlidersHorizontalIcon,
    Bolt,
    NotepadText,
    NotebookPen,
    Info,
    UserCheckIcon,
    // CalendarClock,
} from 'lucide-react'

export type SidebarLink = {
    category: string
    sub_category: SidebarSubCategoryLink[]
    access_roles?: string[]
    segment?: string
}

export type SidebarSubCategoryLink = {
    name: string
    path: string
    icon?: ReactNode
    access_roles?: string[]
    children?: SidebarSubCategoryLink[]
}

export const sidebar: SidebarLink[] = [
    {
        category: 'Overview',
        sub_category: [
            {
                name: 'Dashboard',
                path: '/admin/dashboard',
                icon: <HouseIcon className='w-4' />,
            },
        ],
        access_roles: ['DEVELOPER', 'ADMIN'],
    },
    {
        category: 'Management',
        sub_category: [
            {
                name: 'Event',
                path: '/admin/managements/events',
                icon: <CalendarDaysIcon className='w-4' />,
                access_roles: ['DEVELOPER', 'ADMIN'],
            },
            {
                name: 'Mitra',
                path: '/admin/managements/partners',
                icon: <HandshakeIcon className='w-4' />,
                access_roles: ['DEVELOPER', 'ADMIN'],
            },
            {
                name: 'Peserta',
                path: '/admin/managements/participants',
                icon: <Users className='w-4' />,
                access_roles: ['DEVELOPER', 'ADMIN'],
            },
            {
                name: 'Registration',
                path: '/admin/managements/registrations',
                icon: <UserCheckIcon className='w-4' />,
                access_roles: ['DEVELOPER', 'ADMIN'],
            },
            // {
            //   name: 'Jadwal',
            //   path: '/admin/managements/schedules',
            //   icon: <CalendarClock className='w-4' />,
            //   access_roles: ['DEVELOPER', 'ADMIN'],
            // },
            {
                name: 'Kategori Event',
                path: '/admin/managements/categories',
                icon: <CalendarCogIcon className='w-4' />,
                access_roles: ['DEVELOPER', 'ADMIN'],
            },
        ],
    },
    {
        category: 'Pengaturan',
        sub_category: [
            {
                name: 'Pengguna',
                path: '/admin/settings',
                icon: <UserCogIcon className='w-4' />,
                access_roles: ['DEVELOPER', 'ADMIN'],
                children: [
                    {
                        name: 'Volunteer',
                        path: '/admin/settings/volunteers',
                        access_roles: ['DEVELOPER', 'ADMIN'],
                    },
                    {
                        name: 'Mitra',
                        path: '/admin/settings/partners',
                        access_roles: ['DEVELOPER', 'ADMIN'],
                    },
                    {
                        name: 'USU (SSO)',
                        path: '/admin/settings/users',
                        access_roles: ['DEVELOPER'],
                    },
                ],
            },
            {
                name: 'Hak Akses',
                path: '/admin/settings/roles',
                icon: <SlidersHorizontalIcon className='w-4' />,
                access_roles: ['DEVELOPER'],
            },
        ],
    },
]

export type NavItem = {
    label: string
    href?: string
    name?: string
    segment?: string
    description?: string
    icon?: ReactNode
    type?: 'subMenu' | 'itemMenu' | 'divider'
    children?: NavItem[]
    users?: string[]
    roles?: string[]
}

export type SiteConfig = {
    name: string
    description: string
    navItems: NavItem[]
    navMenuItems: NavItem[]
    breadcrumbs: {
        label: string
        segment: string | string[]
        nopage?: boolean
    }[]
}

export const siteConfig: SiteConfig = {
    name: 'USU | International Student Admission',
    description: 'International student admission universitas sumatera utara',
    breadcrumbs: [
        {
            label: 'Home',
            segment: 'home',
        },
        {
            label: 'Event',
            segment: 'events',
        },
    ],
    navItems: [
        {
            label: 'Information',
            type: 'subMenu',
            segment: 'information',
            icon: <Info size={18} />,
            users: ['SSO', 'AGENCY'],
            children: [
                {
                    label: 'Admission Status',
                    href: '/information/admission-status',
                    segment: 'admission-status',
                    users: ['SSO', 'AGENCY'],
                },
                {
                    label: 'Important Date',
                    href: '/information/important-date',
                    segment: 'important-date',
                    users: ['SSO', 'AGENCY'],
                },
            ],
        },
        {
            label: 'Registration',
            type: 'subMenu',
            segment: 'registration',
            icon: <NotebookPen size={18} />,
            users: ['SSO', 'AGENCY'],
            children: [
                {
                    label: 'Participants',
                    href: '/registration/participants',
                    segment: 'participants',
                    users: ['SSO', 'AGENCY'],
                },
                {
                    label: 'Document Verification',
                    href: '/registration/document-verification',
                    segment: 'document-verification',
                    users: ['SSO'],
                },
                {
                    label: 'Admission Result',
                    href: '/registration/admission-result',
                    segment: 'admission-result',
                    users: ['SSO'],
                },
            ],
        },
        {
            label: 'Recapitulation',
            type: 'subMenu',
            segment: 'recapitulation',
            icon: <NotepadText size={18} />,
            users: ['SSO'],
            children: [
                {
                    label: 'Statistic',
                    href: '/recapitulation/statistic',
                    segment: 'statistic',
                    users: ['SSO'],
                },
            ],
        },
        {
            label: 'Reference',
            type: 'subMenu',
            segment: 'reference',
            icon: <Bolt size={18} />,
            users: ['SSO'],
            children: [
                {
                    label: 'Period',
                    href: '/reference/period',
                    segment: 'period',
                    users: ['SSO'],
                },
                {
                    label: 'Agency',
                    href: '/reference/agency',
                    segment: 'agency',
                    users: ['SSO'],
                },
                {
                    label: 'Grade',
                    href: '/reference/grade',
                    segment: 'grade',
                    users: ['SSO'],
                },
                {
                    label: 'Schedule and Location',
                    href: '/reference/location',
                    segment: 'location',
                    users: ['SSO'],
                },
            ],
        },
        {
            label: 'User Management',
            type: 'subMenu',
            segment: 'user-management',
            icon: <Users size={18} />,
            users: ['SSO', 'AGENCY'],
            children: [
                {
                    label: 'Role',
                    href: '/user-management/role',
                    segment: 'role',
                    users: ['SSO'],
                },
                {
                    label: 'Change Password',
                    href: '/user-management/change-password',
                    segment: 'change-password',
                    users: ['AGENCY'],
                },
                {
                    label: 'User (Agency)',
                    href: '/user-management/user-agency',
                    segment: 'user-agency',
                    users: ['SSO'],
                },
                {
                    label: 'User (SSO)',
                    href: '/user-management/user-sso',
                    segment: 'user-sso',
                    users: ['SSO'],
                },
            ],
        },
    ],
    navMenuItems: [
        {
            label: 'Settings',
            href: '/settings',
        },
        {
            label: 'Logout',
            href: '/logout',
        },
    ],
}
