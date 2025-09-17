/* eslint-disable no-nested-ternary */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useEffect, useState } from 'react'
import { CheckCircle, Clock, AlertCircle, XCircle } from 'lucide-react'

export default function AbsencePage() {
    const [data, setData] = useState({
        hadir: 0,
        izin: 0,
        sakit: 0,
        absen: 0,
    })

    // ambil data dari localStorage
    useEffect(() => {
        const stored = localStorage.getItem('absensi')
        if (stored) {
            setData(JSON.parse(stored))
        }
    }, [])

    const cards = [
        {
            label: 'Hadir',
            value: data.hadir || 0,
            color: 'bg-emerald-100 border-emerald-200 text-emerald-900',
            icon: CheckCircle,
            iconColor: 'text-emerald-600',
        },
        {
            label: 'Izin',
            value: data.izin || 0,
            color: 'bg-amber-100 border-amber-200 text-amber-900',
            icon: Clock,
            iconColor: 'text-amber-600',
        },
        {
            label: 'Sakit',
            value: data.sakit || 0,
            color: 'bg-rose-100 border-rose-200 text-rose-900',
            icon: AlertCircle,
            iconColor: 'text-rose-600',
        },
        {
            label: 'Absen',
            value: data.absen || 0,
            color: 'bg-slate-100 border-slate-200 text-slate-900',
            icon: XCircle,
            iconColor: 'text-slate-600',
        },
    ]

    // Calculate total employees
    const totalEmployees = data.hadir + data.izin + data.sakit + data.absen

    return (
        <main className='min-h-screen bg-white p-6'>
            <div className='mx-auto max-w-7xl'>
                {/* Header */}
                <div className='mb-12'>
                    <h1 className='mb-3 text-4xl font-semibold text-[#002147]'>Dashboard Absensi</h1>
                    <p className='text-lg text-[#002147]'>
                        Ringkasan kehadiran pegawai hari ini{' '}
                        <span className='font-bold text-yellow-500'>
                            (
                            {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                            )
                        </span>
                    </p>
                </div>

                {/* Cards Grid */}
                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                    {cards.map((card) => {
                        const IconComponent = card.icon
                        return (
                            <div
                                key={card.label}
                                className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${card.color}`}
                            >
                                {/* Background Pattern */}
                                <div className='absolute inset-0 opacity-5'>
                                    <div className='h-full w-full bg-gradient-to-br from-transparent via-white to-transparent'></div>
                                </div>

                                {/* Content */}
                                <div className='relative'>
                                    <div className='mb-4 flex items-center justify-between'>
                                        <IconComponent className={`h-6 w-6 ${card.iconColor}`} />
                                        <div
                                            className={`h-2 w-2 rounded-full ${card.iconColor.replace('text-', 'bg-')} opacity-60`}
                                        ></div>
                                    </div>

                                    <div className='space-y-2'>
                                        <p className='text-xl font-medium opacity-70'>{card.label}</p>
                                        <p className='text-6xl font-bold tracking-tight'>{card.value}</p>
                                    </div>
                                </div>

                                {/* Subtle hover effect */}
                                <div className='absolute inset-0 bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-5'></div>
                            </div>
                        )
                    })}
                </div>

                {/* Summary Footer */}
                <div className='mt-12 rounded-xl border border-white/20 bg-white/60 p-6 backdrop-blur-sm'>
                    <div className='flex items-center justify-between text-base'>
                        <span className='text-xl font-semibold text-slate-600'>Total Pegawai:</span>
                        <span className='text-2xl font-semibold text-slate-800'>{totalEmployees}</span>
                    </div>
                </div>
            </div>
        </main>
    )
}
