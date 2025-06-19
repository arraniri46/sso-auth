import Link from 'next/link'
import React from 'react'
import AssetUsuGroup from '@/assets/webp/asset-usu-group.webp'
import AssetUsuForDarkBg from '@/assets/webp/asset-usu-for-dark-bg.webp'
import Image from 'next/image'

export default function Footer() {
    return (
        <footer className='mt-auto w-full bg-zinc-950 p-8 py-6 text-white dark:bg-zinc-800'>
            <div className='mx-auto max-w-7xl'>
                {/* logo */}
                <div className='flex flex-col items-center justify-between gap-12 md:flex-row'>
                    <Link href={'/'}>
                        <Image src={AssetUsuForDarkBg} className='w-28' alt='logo.usu' />
                    </Link>

                    <Image src={AssetUsuGroup} className='w-96' alt={'logo.group'} />
                </div>

                {/* contacts */}

                <span className='block text-center text-white'>{new Date().getFullYear()}</span>
            </div>
        </footer>
    )
}
