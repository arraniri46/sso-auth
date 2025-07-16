'use client'

import { Button } from '@heroui/react'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
    return (
        <main className=''>
            {/* <!-- Navigation --> */}
            <nav className='fixed inset-x-0 top-0 z-50 bg-white py-4'>
                <div className='container mx-auto flex items-center justify-between px-4'>
                    <div className='text-2xl font-bold text-primary'>SAHABAT KUSUMA</div>

                    <div className='flex items-center gap-8'>
                        <div className='hidden space-x-8 md:flex'>
                            <a href='#' className='font-medium text-primary transition-colors hover:text-accent'>
                                Beranda
                            </a>
                            <a href='#' className='text-gray-600 transition-colors hover:text-primary'>
                                Layanan
                            </a>
                            <a href='#' className='text-gray-600 transition-colors hover:text-primary'>
                                Tentang Kami
                            </a>
                            <a href='#' className='text-gray-600 transition-colors hover:text-primary'>
                                Kontak
                            </a>
                        </div>

                        <div>
                            <Button
                                as={Link}
                                href='/admin/dashboard'
                                color='primary'
                                endContent={<ChevronRight className='w-4' />}
                            >
                                Admin Dashboard
                            </Button>
                        </div>
                    </div>

                    <button className='text-primary md:hidden'>
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            className='h-6 w-6'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentColor'
                        >
                            <path
                                stroke-linecap='round'
                                stroke-linejoin='round'
                                stroke-width='2'
                                d='M4 6h16M4 12h16M4 18h16'
                            />
                        </svg>
                    </button>
                </div>
            </nav>

            {/* <!-- Hero Section --> */}
            <header className='relative flex min-h-screen justify-center overflow-hidden bg-[url("/webp/asset-hero-bg.webp")] bg-cover bg-center bg-no-repeat'>
                {/* overlay */}
                <div className='absolute inset-0 z-20 bg-white/85'></div>

                <div className='container relative z-40 mx-auto flex flex-col items-center justify-center px-4 py-16 md:flex-row md:py-24 lg:py-40'>
                    <div className='animate-slide-up mb-12 md:mb-0 md:w-1/2'>
                        <h1 className='mb-6 text-4xl font-bold leading-tight text-accent md:text-5xl'>
                            Portal Layanan Satu Pintu <br />
                            <span className='text-primary'>Kantor Wilayah Kementerian Hukum Sumatera Utara</span>
                        </h1>
                        <p className='mb-8 max-w-lg text-lg text-gray-600'>
                            Sahabat Kusuma menyediakan layanan unggulan dengan komitmen penuh dari pimpinan untuk
                            memberikan pengalaman terbaik bagi seluruh pengguna.
                        </p>
                        <div className='flex space-x-4'>
                            <button className='rounded-lg bg-primary px-8 py-3 font-medium text-white shadow-sm transition-colors hover:bg-primary/90'>
                                Mulai Sekarang
                            </button>
                            <button className='rounded-lg border border-primary px-8 py-3 font-medium text-primary transition-colors hover:bg-primary/5'>
                                Pelajari Lebih Lanjut
                            </button>
                        </div>
                    </div>
                    <div className='animate-float flex justify-center md:w-1/2'>
                        <div className='relative'>
                            <div className='h-64 w-64 rounded-full bg-primary/80 md:h-80 md:w-80'></div>
                            <div className='absolute -right-6 -top-6 flex h-32 w-32 items-center justify-center rounded-2xl bg-accent shadow-sm'>
                                <span className='text-4xl font-bold text-primary'>461M+</span>
                            </div>
                            <div className='absolute -left-6 bottom-6 rounded-xl border border-gray-100 bg-white p-4 shadow-sm'>
                                <p className='text-sm font-medium text-primary'>Total Pengguna</p>
                                <p className='text-2xl font-bold'>183,872</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* <!-- Stats Section --> */}
            <section className='bg-gray-50 py-16'>
                <div className='container mx-auto px-4'>
                    <div className='animate-fade-in mb-12 text-center'>
                        <h2 className='mb-4 text-3xl font-bold text-primary'>Mengapa Memilih Kami?</h2>
                        <p className='mx-auto max-w-2xl text-gray-600'>
                            Kami telah melayani jutaan pengguna dengan komitmen penuh dari seluruh tim
                        </p>
                    </div>

                    <div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
                        <div className='animate-slide-up rounded-xl border border-gray-100 bg-white p-8 text-center'>
                            <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10'>
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    className='h-8 w-8 text-primary'
                                    fill='none'
                                    viewBox='0 0 24 24'
                                    stroke='currentColor'
                                >
                                    <path
                                        stroke-linecap='round'
                                        stroke-linejoin='round'
                                        stroke-width='2'
                                        d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
                                    />
                                </svg>
                            </div>
                            <h3 className='mb-2 text-xl font-bold text-primary'>Layanan Terpercaya</h3>
                            <p className='text-gray-600'>
                                Kami memberikan layanan dengan standar kualitas tertinggi dan keamanan terjamin
                            </p>
                        </div>

                        <div className='animate-slide-up rounded-xl border border-gray-100 bg-white p-8 text-center'>
                            <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10'>
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    className='h-8 w-8 text-primary'
                                    fill='none'
                                    viewBox='0 0 24 24'
                                    stroke='currentColor'
                                >
                                    <path
                                        stroke-linecap='round'
                                        stroke-linejoin='round'
                                        stroke-width='2'
                                        d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
                                    />
                                </svg>
                            </div>
                            <h3 className='mb-2 text-xl font-bold text-primary'>Cepat & Efisien</h3>
                            <p className='text-gray-600'>Proses layanan yang cepat tanpa mengorbankan kualitas hasil</p>
                        </div>

                        <div className='animate-slide-up rounded-xl border border-gray-100 bg-white p-8 text-center'>
                            <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10'>
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    className='h-8 w-8 text-primary'
                                    fill='none'
                                    viewBox='0 0 24 24'
                                    stroke='currentColor'
                                >
                                    <path
                                        stroke-linecap='round'
                                        stroke-linejoin='round'
                                        stroke-width='2'
                                        d='M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z'
                                    />
                                </svg>
                            </div>
                            <h3 className='mb-2 text-xl font-bold text-primary'>Komitmen Pimpinan</h3>
                            <p className='text-gray-600'>Dibawah kepemimpinan Mamazi Rushma yang berdedikasi tinggi</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Services Section --> */}
            <section className='py-16'>
                <div className='container mx-auto px-4'>
                    <div className='animate-fade-in mb-12 text-center'>
                        <h2 className='mb-4 text-3xl font-bold text-primary'>Layanan Per Divisi</h2>
                        <p className='mx-auto max-w-2xl text-gray-600'>
                            Kami menyediakan berbagai layanan khusus untuk memenuhi kebutuhan Anda
                        </p>
                    </div>

                    <div className='mb-12 grid grid-cols-1 gap-8 md:grid-cols-2'>
                        <div className='animate-slide-up rounded-xl border border-gray-100 bg-white p-8'>
                            <div className='mb-6 flex items-start'>
                                <div className='mr-4 rounded-lg bg-primary/10 p-3'>
                                    <svg
                                        xmlns='http://www.w3.org/2000/svg'
                                        className='h-6 w-6 text-primary'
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
                                <div>
                                    <h3 className='mb-2 text-xl font-bold text-primary'>Divisi Administrasi</h3>
                                    <p className='text-gray-600'>
                                        Layanan administrasi terpadu dengan proses yang sederhana dan efisien
                                    </p>
                                </div>
                            </div>
                            <div className='h-2.5 w-full rounded-full bg-gray-200'>
                                <div className='h-2.5 rounded-full bg-primary'></div>
                            </div>
                            <div className='mt-2 flex justify-between text-sm text-gray-500'>
                                <span>Kapasitas Layanan</span>
                                <span>75% Terisi</span>
                            </div>
                        </div>

                        <div className='animate-slide-up rounded-xl border border-gray-100 bg-white p-8'>
                            <div className='mb-6 flex items-start'>
                                <div className='mr-4 rounded-lg bg-primary/10 p-3'>
                                    <svg
                                        xmlns='http://www.w3.org/2000/svg'
                                        className='h-6 w-6 text-primary'
                                        fill='none'
                                        viewBox='0 0 24 24'
                                        stroke='currentColor'
                                    >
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
                                </div>
                                <div>
                                    <h3 className='mb-2 text-xl font-bold text-primary'>Divisi Teknologi</h3>
                                    <p className='text-gray-600'>
                                        Solusi teknologi terkini untuk mendukung bisnis Anda
                                    </p>
                                </div>
                            </div>
                            <div className='h-2.5 w-full rounded-full bg-gray-200'>
                                <div className='h-2.5 rounded-full bg-primary'></div>
                            </div>
                            <div className='mt-2 flex justify-between text-sm text-gray-500'>
                                <span>Kapasitas Layanan</span>
                                <span>60% Terisi</span>
                            </div>
                        </div>
                    </div>

                    <div className='text-center'>
                        <button className='rounded-lg border border-primary px-8 py-3 font-medium text-primary transition-colors hover:bg-primary/5'>
                            Lihat Semua Layanan
                        </button>
                    </div>
                </div>
            </section>

            {/* <!-- Leadership Section --> */}
            <section className='bg-primary py-16 text-white'>
                <div className='container mx-auto px-4'>
                    <div className='animate-fade-in mx-auto mb-12 max-w-4xl text-center'>
                        <h2 className='mb-6 text-3xl font-bold'>Komitmen Pimpinan</h2>
                        <p className='mb-8 text-lg opacity-90'>
                            &quot;Kami berkomitmen untuk memberikan layanan terbaik kepada seluruh pengguna dengan
                            inovasi dan integritas sebagai nilai utama.&quot;
                        </p>

                        <div className='flex items-center justify-center'>
                            <div className='mr-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-accent bg-white/10'>
                                <span className='text-xl font-bold text-accent'>MR</span>
                            </div>
                            <div className='text-left'>
                                <h4 className='font-bold'>Mamazi Rushma</h4>
                                <p className='text-sm opacity-80'>Direktur Utama</p>
                            </div>
                        </div>
                    </div>

                    <div className='animate-slide-up mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4'>
                        <div className='rounded-lg bg-white/10 p-4 text-center'>
                            <p className='mb-2 text-3xl font-bold text-accent'>461M+</p>
                            <p className='text-sm opacity-90'>Total Pengguna</p>
                        </div>
                        <div className='rounded-lg bg-white/10 p-4 text-center'>
                            <p className='mb-2 text-3xl font-bold text-accent'>24/7</p>
                            <p className='text-sm opacity-90'>Layanan</p>
                        </div>
                        <div className='rounded-lg bg-white/10 p-4 text-center'>
                            <p className='mb-2 text-3xl font-bold text-accent'>100%</p>
                            <p className='text-sm opacity-90'>Komitmen</p>
                        </div>
                        <div className='rounded-lg bg-white/10 p-4 text-center'>
                            <p className='mb-2 text-3xl font-bold text-accent'>183K+</p>
                            <p className='text-sm opacity-90'>Pengguna Aktif</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- CTA Section --> */}
            <section className='bg-gray-50 py-16'>
                <div className='container mx-auto px-4'>
                    <div className='animate-fade-in mx-auto max-w-4xl rounded-xl border border-gray-100 bg-white p-8 text-center md:p-12'>
                        <h2 className='mb-4 text-3xl font-bold text-primary'>Siap Menggunakan Layanan Kami?</h2>
                        <p className='mx-auto mb-8 max-w-2xl text-gray-600'>
                            Bergabunglah dengan jutaan pengguna yang telah mempercayakan kebutuhan mereka pada Sahabat
                            Kusuma
                        </p>
                        <button className='mr-4 rounded-lg bg-primary px-8 py-3 font-medium text-white shadow-sm transition-colors hover:bg-primary/90'>
                            Daftar Sekarang
                        </button>
                        <button className='rounded-lg border border-primary px-8 py-3 font-medium text-primary transition-colors hover:bg-primary/5'>
                            Hubungi Kami
                        </button>
                    </div>
                </div>
            </section>

            {/* <!-- Footer --> */}
            <footer className='bg-primary py-12 text-white'>
                <div className='container mx-auto px-4'>
                    <div className='mb-8 grid grid-cols-1 gap-8 md:grid-cols-4'>
                        <div>
                            <h3 className='mb-4 text-xl font-bold'>SAHABAT KUSUMA</h3>
                            <p className='opacity-80'>
                                Menyediakan layanan terbaik dengan komitmen penuh dari seluruh tim.
                            </p>
                        </div>
                        <div>
                            <h4 className='mb-4 font-bold'>Layanan</h4>
                            <ul className='space-y-2'>
                                <li>
                                    <a
                                        href='#'
                                        className='opacity-80 transition-colors hover:text-accent hover:opacity-100'
                                    >
                                        Divisi Administrasi
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href='#'
                                        className='opacity-80 transition-colors hover:text-accent hover:opacity-100'
                                    >
                                        Divisi Teknologi
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href='#'
                                        className='opacity-80 transition-colors hover:text-accent hover:opacity-100'
                                    >
                                        Divisi Lainnya
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className='mb-4 font-bold'>Perusahaan</h4>
                            <ul className='space-y-2'>
                                <li>
                                    <a
                                        href='#'
                                        className='opacity-80 transition-colors hover:text-accent hover:opacity-100'
                                    >
                                        Tentang Kami
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href='#'
                                        className='opacity-80 transition-colors hover:text-accent hover:opacity-100'
                                    >
                                        Tim
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href='#'
                                        className='opacity-80 transition-colors hover:text-accent hover:opacity-100'
                                    >
                                        Karir
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className='mb-4 font-bold'>Hubungi Kami</h4>
                            <ul className='space-y-2'>
                                <li className='opacity-80'>info@sanabatrushma.com</li>
                                <li className='opacity-80'>+62 123 4567 890</li>
                                <li className='opacity-80'>Jl. Contoh No. 123, Jakarta</li>
                            </ul>
                        </div>
                    </div>
                    <div className='border-t border-white/10 pt-8 text-center text-sm opacity-80'>
                        <p>© 2023 Sanabat Rushma Nen. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </main>
    )
}
