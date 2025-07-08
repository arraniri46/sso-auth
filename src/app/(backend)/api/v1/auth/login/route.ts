import { compareHash } from '@/utils/hash'
import { generateAccessToken } from '@/utils/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
    const body = await req.json()

    const hashedPassword = '$2b$10$9my0JLm3a3mL2lFcxpftVe.xHDQvewvKJu1jPf3oTSlHQ0p3OD/Ni'

    const isPasswordValid = await compareHash(body.password, hashedPassword)

    if (isPasswordValid) {
        const token = await generateAccessToken({
            payload: {
                ...body,
                password: hashedPassword,
            },
        })

        return NextResponse.json({
            code: 200,
            status: true,
            message: 'Success',
            data: {
                token: token,
            },
        })
    }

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
        data: {},
    })
}
