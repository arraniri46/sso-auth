'use client'

import { JSX } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Accordion, AccordionItem, Button, cn } from '@heroui/react'
import { globalStore } from '@/store/global-store'
import { ChevronRight, X } from 'lucide-react'
import { sidebar, SidebarLink, SidebarSubCategoryLink } from '@/config/site-config'
import Logo from '@/components/partials/logo'
// import { UserContext } from '@/provider/user-context'
// import AccessControl from '@/components/partials/access-control'

export default function Sidebar(): JSX.Element {
    // context
    // const user = useContext(UserContext)

    // global states
    const { isSidebarOpen, setIsSidebarOpen } = globalStore()

    // pathname
    const pathname = usePathname()

    const homeSegment = pathname === '/' ? 'home' : ''

    return (
        <>
            <aside
                className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 flex w-[calc(100%-6rem)] flex-col items-center gap-y-8 bg-primary px-2 py-4 duration-300 ease-in-out md:w-64 lg:translate-x-0 lg:duration-0`}
            >
                {/* close sidebar */}
                <Button
                    onPress={() => setIsSidebarOpen(false)}
                    className='absolute right-2 top-2 lg:hidden'
                    startContent={<X className='w-5 text-white' />}
                    radius='sm'
                    variant='light'
                    isIconOnly
                />

                {/* logo wrapper*/}
                <div className='flex w-full items-center gap-2'>
                    <Link href={'/'} onClick={() => setIsSidebarOpen(false)}>
                        <Logo className='w-12' />
                    </Link>

                    <div className='flex flex-col'>
                        <h1 className='text-lg font-bold uppercase text-white'>Sahabat Kusuma</h1>

                        <span className='text-sm text-gray-300'>Centralized Access Control</span>
                    </div>
                </div>

                {/* navlinks wrapper*/}
                <div className='relative h-full w-full overflow-y-auto'>
                    <ul className='space-y-4'>
                        {sidebar.map((sidebar: SidebarLink, index: number) => (
                            <li key={`sidebar-category-${index}`}>
                                <div className='flex flex-col gap-1'>
                                    <span
                                        className={`${index === 0 ? 'hidden' : 'block'} text-xs font-medium uppercase text-gray-400`}
                                    >
                                        {sidebar.category}
                                    </span>

                                    <ul>
                                        {sidebar.sub_category.map((link: SidebarSubCategoryLink, index: number) => {
                                            const activeKey =
                                                sidebar.segment ===
                                                (pathname.split('/')[1] ? pathname.split('/')[1] : homeSegment)

                                            return (
                                                <div key={`main-link-${index}`}>
                                                    {!link.children ? (
                                                        // <AccessControl
                                                        //   allowedRoles={link.access_roles || []}
                                                        //   variant='action-button'
                                                        // >
                                                        <li className='relative' key={`link-${index}`}>
                                                            <Button
                                                                onPress={() => setIsSidebarOpen(false)}
                                                                className={`${pathname.includes(link.path) ? 'border-r-4 border-accent bg-accent/20 font-bold' : 'text-white'} flex h-9 items-center justify-start gap-2 p-2 duration-150 hover:bg-secondary`}
                                                                as={Link}
                                                                variant='light'
                                                                color='secondary'
                                                                href={link.path}
                                                                startContent={link.icon}
                                                            >
                                                                <span>{link.name}</span>
                                                            </Button>

                                                            {['/admin/dashboard'].includes(link.path) && (
                                                                <span className='absolute right-4 top-2 rounded-full px-1 text-xs text-warning'>
                                                                    soon
                                                                </span>
                                                            )}
                                                        </li>
                                                    ) : (
                                                        // </AccessControl>
                                                        <li className='relative' key={`link-${index}`}>
                                                            <Accordion
                                                                key={index}
                                                                showDivider={false}
                                                                className='p-0'
                                                                defaultSelectedKeys={
                                                                    pathname.slice(3).startsWith(link.path)
                                                                        ? [link.path]
                                                                        : []
                                                                }
                                                                itemClasses={{
                                                                    base: 'ml-2',
                                                                    trigger: cn(
                                                                        'w-full rounded-md !no-underline hover:bg-accent/20 h-9 gap-2 pl-2',
                                                                    ),
                                                                    indicator: 'mr-2 -rotate-180',
                                                                    title: cn('pr-2 font-semibold text-sm', {
                                                                        '': activeKey,
                                                                    }),
                                                                    startContent: cn('text-white', {
                                                                        '': activeKey,
                                                                    }),
                                                                }}
                                                            >
                                                                <AccordionItem
                                                                    classNames={{
                                                                        title: 'text-sm text-white font-normal',
                                                                        base: 'p-0',
                                                                        content: 'pl-4',
                                                                    }}
                                                                    key={link.path}
                                                                    aria-label={link.name}
                                                                    startContent={link.icon}
                                                                    indicator={
                                                                        <ChevronRight className='w-5 rotate-180' />
                                                                    }
                                                                    title={link.name}
                                                                >
                                                                    {link.children.map(
                                                                        (
                                                                            child: SidebarSubCategoryLink,
                                                                            index: number,
                                                                        ) => (
                                                                            // <AccessControl
                                                                            //   key={`child-${index}`}
                                                                            //   allowedRoles={child.access_roles || []}
                                                                            //   variant='action-button'
                                                                            // >
                                                                            <Button
                                                                                key={`child-${index}`}
                                                                                onPress={() => setIsSidebarOpen(false)}
                                                                                className={`${pathname.includes(child.path) ? 'border-r-4 border-accent bg-accent/20 font-bold text-white' : 'text-white hover:bg-secondary'} flex h-9 items-center justify-start gap-2 p-2 duration-150`}
                                                                                as={Link}
                                                                                variant='light'
                                                                                color='secondary'
                                                                                href={child.path}
                                                                                startContent={child.icon}
                                                                            >
                                                                                <span>{child.name}</span>
                                                                            </Button>
                                                                            // </AccessControl>
                                                                        ),
                                                                    )}
                                                                </AccordionItem>
                                                            </Accordion>

                                                            {link.path === '/roles' && (
                                                                <span className='absolute right-4 top-2 rounded-full bg-warning/20 px-1 text-xs text-warning'>
                                                                    soon
                                                                </span>
                                                            )}
                                                        </li>
                                                    )}
                                                </div>
                                            )
                                        })}
                                    </ul>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* sidebar footer wrapper*/}
                <div className='apply-dark mt-auto flex w-full flex-col items-start border-t px-4 pt-2'></div>
            </aside>

            {/* backdrop layer */}
            <div
                onClick={() => setIsSidebarOpen(false)}
                className={`${isSidebarOpen ? '' : 'hidden'} fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden`}
            ></div>
        </>
    )
}
