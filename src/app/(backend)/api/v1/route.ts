import { NextResponse } from 'next/server'

export async function GET() {
    // example return json
    return NextResponse.json(
        {
            code: 200,
            status: true,
            message: 'Success',
            data: null,
        },
        { status: 200 },
    )
}
