import Sidebar from '@/components/layouts/admin-layouts/sidebar'
import Navbar from '@/components/layouts/admin-layouts/navbar'
// import BreadcrumbsSection from '@/components/partials/breadcrumbs'
import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import LoadingView from '@/components/partials/loading-view'
// import LoadingView from '@/components/partials/loading'
// import UserProvider from '@/provider/user-context'
// import { ApiResponse } from '@/interfaces/api-response'
// import { UserResponse } from '@/interfaces/user/user-response'
// import { me } from '@/app/[locale]/(auth)/auth/actions'

export const metadata: Metadata = {
    title: 'Dashboard | Kanwil Kemenkum Sumut',
    description: 'Kanwil Kemenkum Sumut.',
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const user = {
        data: {
            id: 1,
            name: 'John Doe',
        },
        error: null,
    }

    if (!user || user.error) {
        redirect('/auth/login')
    }

    return (
        <Suspense fallback={<LoadingView isFullScreen />}>
            <Sidebar />

            <div className={`ml-auto min-h-screen p-4 lg:w-[calc(100%-16rem)] lg:p-6`}>
                <Navbar />

                <div className='mt-4'>
                    <div className='mb-4'>{/* <BreadcrumbsSection /> */}</div>

                    {children}
                </div>
            </div>
        </Suspense>
    )
}
