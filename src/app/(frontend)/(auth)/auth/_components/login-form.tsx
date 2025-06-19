'use client'

import { useState } from 'react'
import { Input, Button, Link, Image } from '@heroui/react'
import AssetLogoPengayoman from '@/assets/webp/asset-logo-pengayoman.webp'

export default function LoginForm() {
    const [isVisible, setIsVisible] = useState<boolean>(false)

    return (
        <div className='flex min-h-screen items-center justify-center bg-gray-200'>
            <div className='w-full max-w-md rounded-xl bg-white p-4 md:p-8'>
                <div className='flex items-center gap-4'>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <Image className='w-12' src={AssetLogoPengayoman.src} alt='Kanwil Logo' removeWrapper />

                    <div className='flex flex-col'>
                        <h1 className='text-lg font-bold'>Kanwil Kemenkum Sumut</h1>

                        <span className=''>Single Sign On!</span>
                    </div>
                </div>

                <div className='mt-8 flex flex-col gap-4'>
                    <Input
                        label='NIP'
                        labelPlacement='outside'
                        placeholder='Enter your User ID'
                        radius='sm'
                        variant='bordered'
                    />

                    <Input
                        label='Password'
                        labelPlacement='outside'
                        placeholder='Enter your password'
                        type={isVisible ? 'text' : 'password'}
                        radius='sm'
                        variant='bordered'
                        endContent={
                            <button className='text-sm text-default-400' onClick={() => setIsVisible(!isVisible)}>
                                {isVisible ? '🙈' : '👁️'}
                            </button>
                        }
                    />

                    <div className='flex justify-end text-sm'>
                        <Link href='#' size='sm' color='primary'>
                            Forgot Password?
                        </Link>
                    </div>

                    <Button color='default' fullWidth radius='sm'>
                        Login
                    </Button>
                </div>
            </div>
        </div>
    )
}
