'use client'

import { cn, Image } from '@heroui/react'
import { JSX } from 'react'
import AssetLogo from '@/assets/webp/asset-logo-pengayoman.webp'

export default function Logo({
    className = 'w-28 md:w-32',
    isFooter,
}: {
    className?: string
    isFooter?: boolean
}): JSX.Element {
    return (
        <div className='flex items-center gap-2.5'>
            <figure className={`${!isFooter && ''}`}>
                <Image className={`${cn(className)}`} src={AssetLogo.src} removeWrapper alt='Logo' />
            </figure>
        </div>
    )
}
