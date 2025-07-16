import { Button } from '@heroui/react'
import React from 'react'

export default function RolesPage() {
    return (
        <main className='flex flex-col gap-6'>
            <div className='flex justify-between space-x-4'>
                <div className=''>
                    <h1 className='text-2xl font-bold text-primary'>Manajemen Hak Akses</h1>

                    <span className='text-sm text-gray-500'>Manage roles and access control</span>
                </div>

                <div className='flex space-x-3'>
                    <button className='text-primary-dark flex h-max items-center rounded-md bg-accent px-4 py-2 text-sm font-medium hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2'>
                        <svg className='mr-2 h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                            <path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M12 4v16m8-8H4' />
                        </svg>
                        Create Role
                    </button>
                </div>
            </div>

            {/* role table */}
            <div className='mb-6 overflow-hidden rounded-lg border border-gray-200 bg-white'>
                <div className='overflow-x-auto'>
                    <table className='role-table min-w-full divide-y divide-gray-200'>
                        <thead className='bg-gray-50'>
                            <tr>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Role Name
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
                                    Users
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Key Permissions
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
                            {/* <!-- Role 1 --> */}
                            <tr>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-800'>
                                            SA
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Super Admin</div>
                                            <div className='text-xs text-gray-500'>System-wide access</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='text-sm text-gray-900'>
                                        Full administrative access to all systems and functions
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>12</div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex flex-wrap gap-1'>
                                        <span className='permission-tag rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                            admin:global
                                        </span>
                                        <span className='permission-tag rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                            {' '}
                                            *:*{' '}
                                        </span>
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4 text-right text-sm font-medium'>
                                    <div className='flex justify-end gap-2'>
                                        <Button color='primary' size='sm' isIconOnly>
                                            <svg
                                                className='h-5 w-5'
                                                fill='none'
                                                viewBox='0 0 24 24'
                                                stroke='currentColor'
                                            >
                                                <path
                                                    stroke-linecap='round'
                                                    stroke-linejoin='round'
                                                    stroke-width='2'
                                                    d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                                                />
                                                <path
                                                    stroke-linecap='round'
                                                    stroke-linejoin='round'
                                                    stroke-width='2'
                                                    d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
                                                />
                                            </svg>
                                        </Button>

                                        <Button color='warning' size='sm' isIconOnly>
                                            <svg
                                                className='h-5 w-5'
                                                fill='none'
                                                viewBox='0 0 24 24'
                                                stroke='currentColor'
                                            >
                                                <path
                                                    stroke-linecap='round'
                                                    stroke-linejoin='round'
                                                    stroke-width='2'
                                                    d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
                                                />
                                            </svg>
                                        </Button>

                                        <Button color='danger' size='sm' isIconOnly>
                                            <svg
                                                className='h-5 w-5'
                                                fill='none'
                                                viewBox='0 0 24 24'
                                                stroke='currentColor'
                                            >
                                                <path
                                                    stroke-linecap='round'
                                                    stroke-linejoin='round'
                                                    stroke-width='2'
                                                    d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                                                />
                                            </svg>
                                        </Button>
                                    </div>
                                </td>
                            </tr>

                            {/* <!-- Role 2 --> */}
                            <tr>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-800'>
                                            KK
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Kantor Wilayah</div>
                                            <div className='text-xs text-gray-500'>Kepala Kantor Wilayah</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='text-sm text-gray-900'>
                                        Manage employee data, payroll, and HR operations
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>24</div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex flex-wrap gap-1'>
                                        <span className='permission-tag rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                            admin:hr
                                        </span>
                                        <span className='permission-tag rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                            write:payroll
                                        </span>
                                        <span className='permission-tag rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                            approve:leave
                                        </span>
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4 text-right text-sm font-medium'>
                                    {/* <!-- Same action buttons as above --> */}
                                </td>
                            </tr>

                            {/* <!-- Role 3 --> */}
                            <tr>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-800'>
                                            TU
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Tata Usaha & Umum</div>
                                            <div className='text-xs text-gray-500'>Kepala Bagian Tata Usaha & Umum</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='text-sm text-gray-900'>
                                        Process financial transactions and generate reports
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>18</div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex flex-wrap gap-1'>
                                        <span className='permission-tag rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                            read:finance
                                        </span>
                                        <span className='permission-tag rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                            create:invoice
                                        </span>
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4 text-right text-sm font-medium'>
                                    {/* <!-- Same action buttons as above --> */}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    )
}
