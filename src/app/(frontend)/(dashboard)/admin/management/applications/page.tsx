import React from 'react'

export default function ApplicationsPage() {
    return (
        <main className='flex flex-col gap-6'>
            <div className='flex justify-between space-x-4'>
                <div className=''>
                    <h1 className='text-2xl font-bold text-primary'>Manajemen Aplikasi</h1>

                    <span className='text-sm text-gray-500'>
                        Manage application integrations and access permissions
                    </span>
                </div>

                <div className='flex space-x-3'></div>
            </div>

            {/* <!-- Application Cards --> */}
            <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
                {/* <!-- App 1 --> */}
                <div className='app-card overflow-hidden rounded-lg border border-gray-200 bg-white'>
                    <div className='p-5'>
                        <div className='mb-4 flex items-center'>
                            <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600'>
                                <svg className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                    <path
                                        stroke-linecap='round'
                                        stroke-linejoin='round'
                                        stroke-width='2'
                                        d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
                                    />
                                </svg>
                            </div>
                            <div className='ml-4'>
                                <h3 className='text-lg font-medium'>Employee System</h3>
                                <p className='text-sm text-gray-500'>v2.4.1</p>
                            </div>
                        </div>
                        <div className='mb-4'>
                            <span className='mb-2 mr-2 inline-block rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800'>
                                Active
                            </span>
                            <span className='inline-block rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800'>
                                Production
                            </span>
                        </div>
                        <p className='mb-4 text-sm text-gray-600'>
                            HR management system for employee data, payroll, and attendance
                        </p>

                        <div className='mb-4 flex flex-wrap gap-2'>
                            <span className='permission-chip cursor-default rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                read:employees
                            </span>
                            <span className='permission-chip cursor-default rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                write:payroll
                            </span>
                            <span className='permission-chip cursor-default rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                admin:hr
                            </span>
                        </div>

                        <div className='flex items-center justify-between text-sm'>
                            <div>
                                <p className='text-gray-500'>Last updated</p>
                                <p>2 days ago</p>
                            </div>
                            <div className='flex space-x-2'>
                                <button className='hover:text-primary-dark p-1 text-primary'>
                                    <svg className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                        <path
                                            stroke-linecap='round'
                                            stroke-linejoin='round'
                                            stroke-width='2'
                                            d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
                                        />
                                    </svg>
                                </button>
                                <button className='hover:text-primary-dark p-1 text-primary'>
                                    <svg className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                        <path
                                            stroke-linecap='round'
                                            stroke-linejoin='round'
                                            stroke-width='2'
                                            d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
                                        />
                                        <path
                                            stroke-linecap='round'
                                            stroke-linejoin='round'
                                            stroke-width='2'
                                            d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <!-- App 2 --> */}
                <div className='app-card overflow-hidden rounded-lg border border-gray-200 bg-white'>
                    <div className='p-5'>
                        <div className='mb-4 flex items-center'>
                            <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-green-50 text-green-600'>
                                <svg className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                    <path
                                        stroke-linecap='round'
                                        stroke-linejoin='round'
                                        stroke-width='2'
                                        d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
                                    />
                                </svg>
                            </div>
                            <div className='ml-4'>
                                <h3 className='text-lg font-medium'>Attendance System</h3>
                                <p className='text-sm text-gray-500'>v1.8.3</p>
                            </div>
                        </div>
                        <div className='mb-4'>
                            <span className='mb-2 mr-2 inline-block rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800'>
                                Active
                            </span>
                            <span className='inline-block rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800'>
                                Production
                            </span>
                        </div>
                        <p className='mb-4 text-sm text-gray-600'>
                            Employee time tracking and attendance management system
                        </p>

                        <div className='mb-4 flex flex-wrap gap-2'>
                            <span className='permission-chip cursor-default rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                read:attendance
                            </span>
                            <span className='permission-chip cursor-default rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                write:attendance
                            </span>
                            <span className='permission-chip cursor-default rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                approve:leave
                            </span>
                        </div>

                        <div className='flex items-center justify-between text-sm'>
                            <div>
                                <p className='text-gray-500'>Last updated</p>
                                <p>1 week ago</p>
                            </div>
                            <div className='flex space-x-2'>{/* <!-- Same action buttons as above --> */}</div>
                        </div>
                    </div>
                </div>

                {/* <!-- App 3 --> */}
                <div className='app-card overflow-hidden rounded-lg border border-gray-200 bg-white'>
                    <div className='p-5'>
                        <div className='mb-4 flex items-center'>
                            <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-purple-50 text-purple-600'>
                                <svg className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                    <path
                                        stroke-linecap='round'
                                        stroke-linejoin='round'
                                        stroke-width='2'
                                        d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
                                    />
                                </svg>
                            </div>
                            <div className='ml-4'>
                                <h3 className='text-lg font-medium'>Procurement System</h3>
                                <p className='text-sm text-gray-500'>v3.1.0</p>
                            </div>
                        </div>
                        <div className='mb-4'>
                            <span className='mb-2 mr-2 inline-block rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800'>
                                Active
                            </span>
                            <span className='inline-block rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-800'>
                                Staging
                            </span>
                        </div>
                        <p className='mb-4 text-sm text-gray-600'>Purchase order and inventory management system</p>

                        <div className='mb-4 flex flex-wrap gap-2'>
                            <span className='permission-chip cursor-default rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                read:inventory
                            </span>
                            <span className='permission-chip cursor-default rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                create:po
                            </span>
                            <span className='permission-chip cursor-default rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                approve:po
                            </span>
                        </div>

                        <div className='flex items-center justify-between text-sm'>
                            <div>
                                <p className='text-gray-500'>Last updated</p>
                                <p>3 hours ago</p>
                            </div>
                            <div className='flex space-x-2'>{/* <!-- Same action buttons as above --> */}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* <!-- Permissions Table --> */}
            <div className='overflow-hidden rounded-lg border border-gray-200 bg-white'>
                <div className='border-b border-gray-200 px-6 py-4'>
                    <h2 className='text-lg font-medium text-primary'>Global Permissions</h2>
                    <p className='text-sm text-gray-500'>Manage permissions available across all applications</p>
                </div>
                <div className='overflow-x-auto'>
                    <table className='min-w-full divide-y divide-gray-200'>
                        <thead className='bg-gray-50'>
                            <tr>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Permission
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Description
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Used by Apps
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-gray-200 bg-white'>
                            <tr>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm font-medium text-gray-900'>admin:global</div>
                                    <div className='text-sm text-gray-500'>system-wide</div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='text-sm text-gray-900'>
                                        Full administrative access across all systems
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>14 apps</div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4 text-right text-sm font-medium'>
                                    <button className='hover:text-primary-dark mr-3 text-primary'>Edit</button>
                                    <button className='text-gray-500 hover:text-gray-700'>Archive</button>
                                </td>
                            </tr>
                            {/* <!-- More permission rows... --> */}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* <!-- API Credentials --> */}
            <div className='overflow-hidden rounded-lg border border-gray-200 bg-white'>
                <div className='border-b border-gray-200 px-6 py-4'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <h2 className='text-lg font-medium text-primary'>API Credentials</h2>
                            <p className='text-sm text-gray-500'>Manage integration access keys</p>
                        </div>
                        <button className='hover:bg-primary-dark rounded-md bg-primary px-3 py-1 text-sm text-white'>
                            Generate New Key
                        </button>
                    </div>
                </div>
                <div className='overflow-x-auto'>
                    <table className='min-w-full divide-y divide-gray-200'>
                        <thead className='bg-gray-50'>
                            <tr>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Client ID
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Application
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Last Used
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-gray-200 bg-white'>
                            <tr>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm font-medium text-gray-900'>cli_5f8d...3a2b</div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='text-sm text-gray-900'>Employee System</div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>2 hours ago</div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4 text-right text-sm font-medium'>
                                    <button className='hover:text-primary-dark mr-3 text-primary'>Rotate</button>
                                    <button className='text-red-500 hover:text-red-700'>Revoke</button>
                                </td>
                            </tr>
                            {/* <!-- More API key rows... --> */}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    )
}
