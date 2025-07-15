import React from 'react'

export default function DashboardPage() {
    return (
        <main className='flex flex-col gap-6'>
            <div className=''>
                <h1 className='text-2xl font-bold text-primary'>Dashboard</h1>

                <span className='text-sm text-gray-500'>Centralized access control for all systems</span>
            </div>

            <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
                {/* card */}
                {Array.from({ length: 4 }).map((_, index: number) => (
                    <div key={`card-${index}`} className='rounded-lg bg-white p-4'>
                        <div className='flex items-center justify-between'>
                            <div>
                                <p className='text-sm text-gray-600'>Total Pegawai</p>
                                <p className='text-2xl font-bold text-primary'>2,847</p>
                            </div>
                            <div className='bg-accent flex h-10 w-10 items-center justify-center rounded-lg'>
                                <svg className='h-6 w-6 text-primary' fill='currentColor' viewBox='0 0 20 20'>
                                    <path d='M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z' />
                                </svg>
                            </div>
                        </div>
                        <p className='mt-2 text-sm text-green-600'>+5.2% from last month</p>
                    </div>
                ))}
            </div>

            {/* connected systems */}
            <div className='rounded-lg bg-white p-4'>
                <div className='mb-4 flex items-center justify-between'>
                    <h2 className='text-lg font-medium text-primary'>Connected Applications</h2>
                    <a href='#' className='hover:text-primary-dark text-sm font-medium text-primary'>
                        Manage all
                    </a>
                </div>
                <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
                    <div className='hover:border-primary-light rounded-lg border border-gray-200 p-4 transition-colors'>
                        <div className='mb-3 flex items-center'>
                            <div className='flex h-10 w-10 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
                                <svg className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                    <path
                                        stroke-linecap='round'
                                        stroke-linejoin='round'
                                        stroke-width='2'
                                        d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
                                    />
                                </svg>
                            </div>
                            <h3 className='ml-2 text-lg font-medium'>Employee System</h3>
                        </div>
                        <p className='mb-3 text-sm text-gray-500'>
                            Manage all employee data, payroll, and HR functions.
                        </p>
                        <div className='flex justify-between text-sm'>
                            <span className='text-gray-500'>1,892 active users</span>
                            <span className='font-medium text-primary'>Configure</span>
                        </div>
                    </div>

                    <div className='hover:border-primary-light rounded-lg border border-gray-200 p-4 transition-colors'>
                        <div className='mb-3 flex items-center'>
                            <div className='flex h-10 w-10 items-center justify-center rounded-md bg-green-50 text-green-600'>
                                <svg className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                    <path
                                        stroke-linecap='round'
                                        stroke-linejoin='round'
                                        stroke-width='2'
                                        d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
                                    />
                                </svg>
                            </div>
                            <h3 className='ml-2 text-lg font-medium'>Attendance System</h3>
                        </div>
                        <p className='mb-3 text-sm text-gray-500'>
                            Track employee attendance, leaves, and time management.
                        </p>
                        <div className='flex justify-between text-sm'>
                            <span className='text-gray-500'>2,531 active users</span>
                            <span className='font-medium text-primary'>Configure</span>
                        </div>
                    </div>

                    <div className='hover:border-primary-light rounded-lg border border-gray-200 p-4 transition-colors'>
                        <div className='mb-3 flex items-center'>
                            <div className='flex h-10 w-10 items-center justify-center rounded-md bg-purple-50 text-purple-600'>
                                <svg className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                    <path
                                        stroke-linecap='round'
                                        stroke-linejoin='round'
                                        stroke-width='2'
                                        d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
                                    />
                                </svg>
                            </div>
                            <h3 className='ml-2 text-lg font-medium'>Procurement System</h3>
                        </div>
                        <p className='mb-3 text-sm text-gray-500'>
                            Manage purchasing, inventory, and vendor relationships.
                        </p>
                        <div className='flex justify-between text-sm'>
                            <span className='text-gray-500'>423 active users</span>
                            <span className='font-medium text-primary'>Configure</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
