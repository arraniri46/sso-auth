'use client'

import { Spinner } from '@heroui/react'
import { JSX } from 'react'

export default function LoadingView({
    className = 'w-24',
    isFullScreen = false,
}: {
    className?: string
    isFullScreen?: boolean
}): JSX.Element {
    return (
        <div
            className={`${
                isFullScreen
                    ? 'bg-dark/50 fixed inset-0 z-50 flex h-screen items-center justify-center backdrop-blur-sm'
                    : ''
            }`}
        >
            <Spinner className={`${className}`} />
        </div>
    )
}
