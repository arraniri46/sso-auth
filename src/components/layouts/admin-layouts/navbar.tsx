'use client'

import { getPeriod } from '@/utils/helpers'
import { Button } from '@heroui/react'
import { JSX } from 'react'
import { MenuIcon } from 'lucide-react'
import { globalStore } from '@/store/global-store'
// import { UserContext } from '@/provider/user-context'
// import UserMenuDropdown from './user-menu-dropdown'
// import { ThemeSwitcher } from '@/components/partials/theme-switcher'

export default function Navbar(): JSX.Element {
    // context
    // const user = useContext(UserContext)

    // global states
    const { isSidebarOpen, setIsSidebarOpen } = globalStore()

    return (
        <nav className='sticky top-4 z-30 flex items-center justify-between gap-4 rounded-md bg-primary p-2 px-4'>
            <span className='text-base font-medium text-white'>
                {getPeriod()}, <span className='font-bold'>{'Admin'}!</span>
            </span>

            <div className='flex items-center gap-2'>
                {/* <ThemeSwitcher /> */}

                {/* <UserMenuDropdown /> */}

                <Button
                    onPress={() => setIsSidebarOpen(!isSidebarOpen)}
                    className='lg:hidden'
                    startContent={<MenuIcon className='w-5 text-primary' />}
                    variant='light'
                    radius='sm'
                    aria-label='Open Sidebar'
                    isIconOnly
                />
            </div>
        </nav>
    )
}
