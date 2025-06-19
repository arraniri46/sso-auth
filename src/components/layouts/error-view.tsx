'use client'

import { Button } from '@heroui/react'
import { RefreshCw } from 'lucide-react'
import React from 'react'

export default function ErrorView() {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-4'>
      <header className='space-y-2 text-center'>
        <h1 className='text-4xl font-bold'>Something went wrong!</h1>

        <p>Try to refresh this page.</p>
      </header>

      <section>
        <Button
          onPress={
            // Attempt to recover by trying to re-render the segment
            () => window.location.reload()
          }
          color='primary'
          startContent={<RefreshCw className='w-4' />}
        >
          Refresh
        </Button>
      </section>
    </div>
  )
}
