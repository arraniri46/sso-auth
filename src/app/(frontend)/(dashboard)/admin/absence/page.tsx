/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useEffect, useState } from 'react'

export default function AbsenceAdminPage() {
    const [form, setForm] = useState({
        hadir: 0,
        izin: 0,
        sakit: 0,
        absen: 0,
    })

    // ambil data dari localStorage kalau ada
    useEffect(() => {
        const stored = localStorage.getItem('absensi')
        if (stored) {
            setForm(JSON.parse(stored))
        }
    }, [])

    const handleChange = (e: any) => {
        setForm({
            ...form,
            [e.target.name]: Number(e.target.value),
        })
    }

    const handleSave = () => {
        localStorage.setItem('absensi', JSON.stringify(form))
        alert('Data absensi berhasil disimpan!')
    }

    return (
        <main className='min-h-screen bg-gray-50 p-8'>
            <h1 className='mb-6 text-2xl font-bold text-[#002147]'>Admin Input Absensi</h1>

            <div className='max-w-md space-y-4 rounded-lg bg-white p-6 shadow'>
                {['hadir', 'izin', 'sakit', 'absen'].map((key) => (
                    <div key={key}>
                        <label className='block text-sm font-medium capitalize'>{key}</label>
                        <input
                            type='number'
                            name={key}
                            value={form[key as keyof typeof form]}
                            onChange={handleChange}
                            className='mt-1 w-full rounded-lg border px-3 py-2 focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]'
                        />
                    </div>
                ))}

                <button
                    onClick={handleSave}
                    className='w-full rounded-lg bg-[#FFD700] px-4 py-2 font-semibold text-[#002147] hover:bg-yellow-400'
                >
                    Simpan Data
                </button>
            </div>
        </main>
    )
}
