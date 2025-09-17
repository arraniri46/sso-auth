'use client'

import { useEffect, useState } from 'react'

export default function AbsenceAdminPage() {
    // State utama
    type Pegawai = { id: number; nama: string }
    type Absensi = { id: number; pegawaiId: number; status: string; tanggal: string }

    const [pegawai, setPegawai] = useState<Pegawai[]>([])
    const [absensi, setAbsensi] = useState<Absensi[]>([])

    const [namaBaru, setNamaBaru] = useState('')
    const [selectedPegawai, setSelectedPegawai] = useState('')
    const [status, setStatus] = useState('Hadir')

    // Load data dari localStorage saat pertama kali
    useEffect(() => {
        const savedPegawai = localStorage.getItem('pegawai')
        const savedAbsensi = localStorage.getItem('absensi')

        if (savedPegawai) setPegawai(JSON.parse(savedPegawai))
        if (savedAbsensi) setAbsensi(JSON.parse(savedAbsensi))
    }, [])

    // Simpan ke localStorage setiap kali data berubah
    useEffect(() => {
        localStorage.setItem('pegawai', JSON.stringify(pegawai))
    }, [pegawai])

    useEffect(() => {
        localStorage.setItem('absensi', JSON.stringify(absensi))
    }, [absensi])

    // Tambah pegawai
    const tambahPegawai = () => {
        if (!namaBaru.trim()) return
        const newPegawai = {
            id: Date.now(),
            nama: namaBaru,
        }
        setPegawai([...pegawai, newPegawai])
        setNamaBaru('')
    }

    // Hapus pegawai
    const hapusPegawai = (id: number) => {
        setPegawai(pegawai.filter((p) => p.id !== id))
        setAbsensi(absensi.filter((a) => a.pegawaiId !== id))
    }

    // Tambah absensi
    const tambahAbsensi = () => {
        if (!selectedPegawai) return
        const newAbsensi = {
            id: Date.now(),
            pegawaiId: Number(selectedPegawai),
            status,
            tanggal: new Date().toLocaleDateString('id-ID'),
        }
        setAbsensi([...absensi, newAbsensi])
        setSelectedPegawai('')
        setStatus('Hadir')
    }

    const statusStyle = (s: string) => {
        switch (s) {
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
        <main className='mx-auto w-full flex-1 space-y-8'>
            {/* Manajemen Pegawai */}
            <section>
                <h2 className='mb-3 text-lg font-semibold text-[#002147]'>Manajemen Pegawai</h2>

                {/* Form tambah pegawai */}
                <div className='mb-4 flex gap-2'>
                    <input
                        type='text'
                        placeholder='Nama pegawai'
                        value={namaBaru}
                        onChange={(e) => setNamaBaru(e.target.value)}
                        className='flex-1 rounded border px-3 py-2'
                    />
                    <button
                        onClick={tambahPegawai}
                        className='rounded bg-[#FFD700] px-4 py-2 font-semibold text-[#002147]'
                    >
                        Tambah
                    </button>
                </div>

                {/* Tabel pegawai */}
                <table className='min-w-full overflow-hidden rounded-lg bg-white text-sm shadow'>
                    <thead className='bg-[#FFD700] text-[#002147]'>
                        <tr>
                            <th className='px-4 py-2 text-left'>No</th>
                            <th className='px-4 py-2 text-left'>Nama Pegawai</th>
                            <th className='px-4 py-2'>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pegawai.map((p, idx) => (
                            <tr key={p.id} className='border-b'>
                                <td className='px-4 py-2'>{idx + 1}</td>
                                <td className='px-4 py-2'>{p.nama}</td>
                                <td className='px-4 py-2 text-center'>
                                    <button onClick={() => hapusPegawai(p.id)} className='text-red-600 hover:underline'>
                                        Hapus
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {pegawai.length === 0 && (
                            <tr>
                                <td colSpan={3} className='px-4 py-4 text-center text-gray-500'>
                                    Belum ada pegawai
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </section>

            {/* Input Absensi */}
            <section>
                <h2 className='mb-3 text-lg font-semibold text-[#002147]'>Input Absensi</h2>

                {/* Form absensi */}
                <div className='mb-4 flex gap-2'>
                    <select
                        value={selectedPegawai}
                        onChange={(e) => setSelectedPegawai(e.target.value)}
                        className='flex-1 rounded border px-3 py-2'
                    >
                        <option value=''>-- Pilih Pegawai --</option>
                        {pegawai.map((p) => (
                            <option key={p.id} value={p.id}>
                                {p.nama}
                            </option>
                        ))}
                    </select>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className='rounded border px-3 py-2'
                    >
                        <option value='Hadir'>Hadir</option>
                        <option value='Absen'>Absen</option>
                        <option value='Izin'>Izin</option>
                    </select>
                    <button onClick={tambahAbsensi} className='rounded bg-[#002147] px-4 py-2 text-white'>
                        Simpan
                    </button>
                </div>

                {/* Tabel absensi */}
                <table className='min-w-full overflow-hidden rounded-lg bg-white text-sm shadow'>
                    <thead className='bg-[#FFD700] text-[#002147]'>
                        <tr>
                            <th className='px-4 py-2 text-left'>No</th>
                            <th className='px-4 py-2 text-left'>Nama Pegawai</th>
                            <th className='px-4 py-2 text-left'>Status</th>
                            <th className='px-4 py-2 text-left'>Tanggal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {absensi.map((a, idx) => {
                            const peg = pegawai.find((p) => p.id === a.pegawaiId)
                            return (
                                <tr key={a.id} className='border-b'>
                                    <td className='px-4 py-2'>{idx + 1}</td>
                                    <td className='px-4 py-2'>{peg?.nama || 'Tidak Ditemukan'}</td>
                                    <td className='px-4 py-2'>
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(
                                                a.status,
                                            )}`}
                                        >
                                            {a.status}
                                        </span>
                                    </td>
                                    <td className='px-4 py-2'>{a.tanggal}</td>
                                </tr>
                            )
                        })}
                        {absensi.length === 0 && (
                            <tr>
                                <td colSpan={4} className='px-4 py-4 text-center text-gray-500'>
                                    Belum ada data absensi
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </section>
        </main>
    )
}
