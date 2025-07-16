import type { Metadata } from 'next'
import './globals.css'
import NextTopLoader from 'nextjs-toploader'

export const metadata: Metadata = {
    title: 'NextJS Starter Kit',
    description: 'This is a NextJS starter kit',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang='en'>
            <body className='bg-gray-100'>
                <NextTopLoader color='#ffed00' showSpinner={false} />
                {children}
            </body>
        </html>
    )
}
