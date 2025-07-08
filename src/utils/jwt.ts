import jwt from 'jsonwebtoken'

const JWT_SECRET = 'secret'
const REFRESH_TOKEN_SECRET = 'refresh_secret'

export async function generateAccessToken({ payload }: { payload: Record<string, string> }) {
    return jwt.sign({ payload }, JWT_SECRET, { expiresIn: '15m' })
}

export async function generateRefreshToken({ payload }: { payload: Record<string, string> }) {
    return jwt.sign({ payload }, REFRESH_TOKEN_SECRET, { expiresIn: '7d' })
}
