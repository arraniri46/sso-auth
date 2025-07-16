import { Button } from '@heroui/react'
import React from 'react'

export default function DepartmentsPage() {
    return (
        <main className='flex flex-col gap-6'>
            <div className='flex justify-between space-x-4'>
                <div className=''>
                    <h1 className='text-2xl font-bold text-primary'>Manajemen Departemen (Jabatan)</h1>

                    <span className='text-sm text-gray-500'>Manage departmens and positions</span>
                </div>

                <div className='flex space-x-3'>
                    <button className='text-primary-dark flex h-max items-center rounded-md bg-accent px-4 py-2 text-sm font-medium hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2'>
                        <svg className='mr-2 h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                            <path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M12 4v16m8-8H4' />
                        </svg>
                        Create Department
                    </button>
                </div>
            </div>

            {/* department table */}
            <div className='mb-6 overflow-hidden rounded-lg border border-gray-200 bg-white'>
                <div className='overflow-x-auto'>
                    <table className='dept-table min-w-full divide-y divide-gray-200'>
                        <thead className='bg-gray-50'>
                            <tr>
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
                                    Code
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Head
                                </th>
                                <th
                                    scope='col'
                                    className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                                >
                                    Positions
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
                            {/* <!-- Department 1 --> */}
                            <tr>
                                <td className='px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-800'>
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
                                                    d='M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
                                                />
                                            </svg>
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Human Resources</div>
                                            <div className='text-xs text-gray-500'>Manages employee lifecycle</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>HR</div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='h-8 w-8 flex-shrink-0 rounded-full bg-gray-200'>
                                            <img
                                                className='h-8 w-8 rounded-full'
                                                src='https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                                                alt=''
                                            />
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Jane Cooper</div>
                                            <div className='text-xs text-gray-500'>HR Director</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex flex-wrap gap-1'>
                                        <span className='badge rounded bg-blue-100 px-2 py-1 text-xs text-blue-800'>
                                            {' '}
                                            HR Director{' '}
                                        </span>
                                        <span className='badge rounded bg-blue-100 px-2 py-1 text-xs text-blue-800'>
                                            {' '}
                                            HR Manager{' '}
                                        </span>
                                        <span className='badge rounded bg-blue-100 px-2 py-1 text-xs text-blue-800'>
                                            {' '}
                                            Recruiter{' '}
                                        </span>
                                    </div>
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

                            {/* <!-- Department 2 --> */}
                            <tr>
                                <td className='px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-800'>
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
                                                    d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                                                />
                                            </svg>
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Finance</div>
                                            <div className='text-xs text-gray-500'>Manages company finances</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>FIN</div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='h-8 w-8 flex-shrink-0 rounded-full bg-gray-200'>
                                            <img
                                                className='h-8 w-8 rounded-full'
                                                src='https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                                                alt=''
                                            />
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Leslie Alexander</div>
                                            <div className='text-xs text-gray-500'>CFO</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex flex-wrap gap-1'>
                                        <span className='badge rounded bg-green-100 px-2 py-1 text-xs text-green-800'>
                                            {' '}
                                            CFO{' '}
                                        </span>
                                        <span className='badge rounded bg-green-100 px-2 py-1 text-xs text-green-800'>
                                            {' '}
                                            Accountant{' '}
                                        </span>
                                        <span className='badge rounded bg-green-100 px-2 py-1 text-xs text-green-800'>
                                            Financial Analyst
                                        </span>
                                    </div>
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

                            {/* <!-- Department 3 --> */}
                            <tr>
                                <td className='px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-yellow-100 text-yellow-800'>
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
                                                    d='M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
                                                />
                                            </svg>
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>
                                                Information Technology
                                            </div>
                                            <div className='text-xs text-gray-500'>
                                                Manages technology infrastructure
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>IT</div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='h-8 w-8 flex-shrink-0 rounded-full bg-gray-200'>
                                            <img
                                                className='h-8 w-8 rounded-full'
                                                src='https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                                                alt=''
                                            />
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Michael Foster</div>
                                            <div className='text-xs text-gray-500'>CTO</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex flex-wrap gap-1'>
                                        <span className='badge rounded bg-yellow-100 px-2 py-1 text-xs text-yellow-800'>
                                            {' '}
                                            CTO{' '}
                                        </span>
                                        <span className='badge rounded bg-yellow-100 px-2 py-1 text-xs text-yellow-800'>
                                            Software Engineer
                                        </span>
                                        <span className='badge rounded bg-yellow-100 px-2 py-1 text-xs text-yellow-800'>
                                            System Admin
                                        </span>
                                    </div>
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

                            {/* <!-- Department 4 (Inactive) --> */}
                            <tr>
                                <td className='px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-800'>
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
                                                    d='M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
                                                />
                                            </svg>
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Quality Assurance</div>
                                            <div className='text-xs text-gray-500'>Ensures product quality</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <div className='text-sm text-gray-900'>QA</div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex items-center'>
                                        <div className='h-8 w-8 flex-shrink-0 rounded-full bg-gray-200'>
                                            <img
                                                className='h-8 w-8 rounded-full'
                                                src='https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                                                alt=''
                                            />
                                        </div>
                                        <div className='ml-4'>
                                            <div className='text-sm font-medium text-gray-900'>Dries Vincent</div>
                                            <div className='text-xs text-gray-500'>QA Lead</div>
                                        </div>
                                    </div>
                                </td>
                                <td className='px-6 py-4'>
                                    <div className='flex flex-wrap gap-1'>
                                        <span className='badge rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                            {' '}
                                            QA Lead{' '}
                                        </span>
                                        <span className='badge rounded bg-gray-100 px-2 py-1 text-xs text-gray-800'>
                                            {' '}
                                            Tester{' '}
                                        </span>
                                    </div>
                                </td>
                                <td className='whitespace-nowrap px-6 py-4'>
                                    <span className='inline-flex rounded-full bg-red-100 px-2 text-xs font-semibold leading-5 text-red-800'>
                                        Inactive
                                    </span>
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
