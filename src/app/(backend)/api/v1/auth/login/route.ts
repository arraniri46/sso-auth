import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
    const body = await req.json()

    if (!body) {
        return NextResponse.json(
            {
                code: 400,
                status: false,
                message: 'Error',
                data: null,
            },
            { status: 400 },
        )
    }

    return NextResponse.json({
        code: 200,
        status: true,
        message: 'Success',
        data: {
            token: 'fake_token',
        },
    })
}
