import { Button } from '@heroui/react'
import React from 'react'

export default function EmployeesPage() {
    return (
        <main className='flex flex-col gap-6'>
            <div className='flex justify-between space-x-4'>
                <div className=''>
                    <h1 className='text-2xl font-bold text-primary'>Manajemen Pegawai</h1>

                    <span className='text-sm text-gray-500'>Manage all employee accounts and access permissions</span>
                </div>

                <div className='flex space-x-3'>
                    <button className='text-primary-dark flex h-max items-center rounded-md bg-accent px-4 py-2 text-sm font-medium hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2'>
                        <svg className='mr-2 h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                            <path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M12 4v16m8-8H4' />
                        </svg>
                        Add Employee
                    </button>

                    <button className='hover:bg-primary-light flex h-max items-center rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary hover:text-white focus:outline-none'>
                        <svg className='mr-2 h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                            <path
                                stroke-linecap='round'
                                stroke-linejoin='round'
                                stroke-width='2'
                                d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4'
                            />
                        </svg>
                        Export
                    </button>
                </div>
            </div>

            {/* <!-- Filters --> */}
            <div className='rounded-lg bg-white p-4'>
                <div className='grid grid-cols-1 gap-4 md:grid-cols-4'>
                    <div>
                        <label className='mb-1 block text-sm font-medium text-gray-700'>Department</label>
                        <select className='block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-primary sm:text-sm'>
                            <option>All Departments</option>
                            <option>HR</option>
                            <option>Finance</option>
                            <option>IT</option>
                            <option>Operations</option>
                        </select>
                    </div>
                    <div>
                        <label className='mb-1 block text-sm font-medium text-gray-700'>Status</label>
                        <select className='block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-primary sm:text-sm'>
                            <option>All Status</option>
                            <option>Active</option>
                            <option>Inactive</option>
                            <option>Suspended</option>
                        </select>
                    </div>
                    <div>
                        <label className='mb-1 block text-sm font-medium text-gray-700'>Role</label>
                        <select className='block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-primary sm:text-sm'>
                            <option>All Roles</option>
                            <option>Admin</option>
                            <option>Manager</option>
                            <option>Staff</option>
                        </select>
                    </div>
                    <div className='flex items-end'>
                        <button className='hover:bg-primary-dark w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-white focus:outline-none'>
                            Apply Filters
                        </button>
                    </div>
                </div>
            </div>

            {/* <!-- Users Table --> */}
            <div className='overflow-hidden rounded-lg border border-gray-200 bg-white'>
                <div className='overflow-x-auto'>
                    <table className='user-table min-w-full divide-y divide-gray-200'>
                        <thead className='bg-gray-50'>
                            <tr>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Employee
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Department
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Role
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Status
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
                            {/* <!-- User 1 --> */}
                            <tr>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='h-10 w-10 flex-shrink-0'>
                                            <img
                                                className='h-10 w-10 rounded-full'
                                                src='https://ui-avatars.com/api/?name=John+Doe&background=2d2d7a&color=fff'
                                                alt=''
                                            />
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>John Doe</div>
                                            <div className='text-sm text-gray-500'>john.doe@company.com</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>Human Resources</div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <span className='inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800'>
                                        HR Manager
                                    </span>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <span className='inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800'>
                                        Active
                                    </span>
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

                            {/* <!-- User 2 --> */}
                            <tr>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='h-10 w-10 flex-shrink-0'>
                                            <img
                                                className='h-10 w-10 rounded-full'
                                                src='https://ui-avatars.com/api/?name=Jane+Smith&background=1f1f59&color=fff'
                                                alt=''
                                            />
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Jane Smith</div>
                                            <div className='text-sm text-gray-500'>jane.smith@company.com</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>Finance</div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <span className='inline-flex rounded-full bg-blue-100 px-2 text-xs font-semibold leading-5 text-blue-800'>
                                        Finance Staff
                                    </span>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <span className='inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800'>
                                        Active
                                    </span>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4 text-right text-sm font-medium'>
                                    {/* <!-- Same action buttons as above --> */}
                                </td>
                            </tr>

                            {/* <!-- User 3 --> */}
                            <tr>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='h-10 w-10 flex-shrink-0'>
                                            <img
                                                className='h-10 w-10 rounded-full'
                                                src='https://ui-avatars.com/api/?name=Robert+Johnson&background=ffed00&color=1f1f59'
                                                alt=''
                                            />
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Robert Johnson</div>
                                            <div className='text-sm text-gray-500'>robert.j@company.com</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>IT</div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <span className='inline-flex rounded-full bg-purple-100 px-2 text-xs font-semibold leading-5 text-purple-800'>
                                        System Admin
                                    </span>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <span className='inline-flex rounded-full bg-yellow-100 px-2 text-xs font-semibold leading-5 text-yellow-800'>
                                        On Leave
                                    </span>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4 text-right text-sm font-medium'>
                                    {/* <!-- Same action buttons as above --> */}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* <!-- Pagination --> */}
                <div className='flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6'>
                    <div className='hidden sm:flex sm:flex-1 sm:items-center sm:justify-between'>
                        <div>
                            <p className='text-sm text-gray-700'>
                                Showing <span className='font-medium'>1</span> to{' '}
                                <span className='font-medium'>10</span> of
                                <span className='font-medium'>2847</span> results
                            </p>
                        </div>
                        <div>
                            <nav
                                className='relative z-0 inline-flex -space-x-px rounded-md shadow-sm'
                                aria-label='Pagination'
                            >
                                <a
                                    href='#'
                                    className='relative inline-flex items-center rounded-l-md border border-gray-300 bg-white px-2 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50'
                                >
                                    <span className='sr-only'>Previous</span>
                                    <svg className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                        <path
                                            stroke-linecap='round'
                                            stroke-linejoin='round'
                                            stroke-width='2'
                                            d='M15 19l-7-7 7-7'
                                        />
                                    </svg>
                                </a>
                                <a
                                    href='#'
                                    aria-current='page'
                                    className='relative z-10 inline-flex items-center border border-primary bg-primary px-4 py-2 text-sm font-medium text-white'
                                >
                                    1
                                </a>
                                <a
                                    href='#'
                                    className='relative inline-flex items-center border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50'
                                >
                                    2
                                </a>
                                <a
                                    href='#'
                                    className='relative inline-flex items-center border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50'
                                >
                                    3
                                </a>
                                <span className='relative inline-flex items-center border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700'>
                                    ...
                                </span>
                                <a
                                    href='#'
                                    className='relative inline-flex items-center border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50'
                                >
                                    284
                                </a>
                                <a
                                    href='#'
                                    className='relative inline-flex items-center rounded-r-md border border-gray-300 bg-white px-2 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50'
                                >
                                    <span className='sr-only'>Next</span>
                                    <svg className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                        <path
                                            stroke-linecap='round'
                                            stroke-linejoin='round'
                                            stroke-width='2'
                                            d='M9 5l7 7-7 7'
                                        />
                                    </svg>
                                </a>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
