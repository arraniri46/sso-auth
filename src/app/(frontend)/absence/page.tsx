/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useEffect, useState } from 'react'

export default function AbsencePage() {
    // states
    const [data, setData] = useState<{ id: number; nama: string; status: string }[]>([])
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 5

    // Hitung data untuk ditampilkan
    const totalPages = Math.ceil(data.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const currentData = data.slice(startIndex, startIndex + itemsPerPage)

    useEffect(() => {
        // Ambil data dari localStorage
        const savedAbsensi = localStorage.getItem('absensi')
        const savedPegawai = localStorage.getItem('pegawai')

        if (savedAbsensi && savedPegawai) {
            const absensi = JSON.parse(savedAbsensi)
            const pegawai = JSON.parse(savedPegawai)

            // Gabungkan data absensi dengan nama pegawai
            const mergedData = absensi.map((a: any) => {
                const peg = pegawai.find((p: any) => p.id === a.pegawaiId)
                return {
                    id: a.id,
                    nama: peg ? peg.nama : 'Unknown',
                    status: a.status,
                }
            })
            setData(mergedData)
        }
    }, [])

    // Style status
    const statusStyle = (status: string) => {
        switch (status) {
            case 'Hadir':
                return 'bg-green-100 text-green-700'
            case 'Absen':
                return 'bg-red-100 text-red-700'
            case 'Izin':
                return 'bg-yellow-100 text-yellow-700'
            default:
                return 'bg-gray-100 text-gray-700'
        }
    }

    return (
        <main className='mx-auto'>
            <div className='flex min-h-screen flex-col bg-gray-50'>
                {/* Header */}
                <header className='bg-[#002147] p-4 text-white shadow-md'>
                    <div className='mx-auto flex max-w-6xl items-center justify-between'>
                        <h1 className='text-xl font-bold'>Absensi Pegawai</h1>
                        <span className='text-sm'>Kementerian Hukum</span>
                    </div>
                </header>

                {/* Main */}
                <main className='mx-auto w-full max-w-6xl flex-1 p-6'>
                    {/* Judul */}
                    <section className='mb-6'>
                        <h2 className='text-2xl font-semibold text-[#002147]'>Daftar Absensi Hari Ini</h2>
                        <p className='text-sm text-gray-600'>Tanggal: 17 September 2025</p>
                    </section>

                    {/* Tabel */}
                    <section className='overflow-x-auto rounded-lg bg-white shadow'>
                        <table className='min-w-full text-sm'>
                            <thead className='bg-[#FFD700] text-[#002147]'>
                                <tr>
                                    <th className='px-4 py-3 text-left'>No</th>
                                    <th className='px-4 py-3 text-left'>Nama Pegawai</th>
                                    <th className='px-4 py-3 text-left'>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentData.map((item, idx) => (
                                    <tr key={item.id} className='border-b'>
                                        <td className='px-4 py-3'>{startIndex + idx + 1}</td>
                                        <td className='px-4 py-3'>{item.nama}</td>
                                        <td className='px-4 py-3'>
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(
                                                    item.status,
                                                )}`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>

                    {/* Pagination */}
                    <section className='mt-4 flex items-center justify-between'>
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage((p) => p - 1)}
                            className='rounded bg-[#002147] px-3 py-1 text-white disabled:opacity-50'
                        >
                            Prev
                        </button>
                        <span className='text-sm'>
                            Halaman {currentPage} dari {totalPages}
                        </span>
                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage((p) => p + 1)}
                            className='rounded bg-[#FFD700] px-3 py-1 text-[#002147] disabled:opacity-50'
                        >
                            Next
                        </button>
                    </section>

                    {/* Tombol Admin */}
                    {/* <section className='mt-6 flex justify-end'>
                        <button className='rounded bg-[#FFD700] px-4 py-2 font-semibold text-[#002147] shadow hover:bg-yellow-400'>
                            Kelola Data
                        </button>
                    </section> */}
                </main>

                {/* Footer */}
                <footer className='bg-[#002147] p-4 text-center text-white'>
                    <p className='text-xs'>&copy; 2025 Kementerian Hukum - Sistem Absensi Pegawai</p>
                </footer>
            </div>
        </main>
    )
}
