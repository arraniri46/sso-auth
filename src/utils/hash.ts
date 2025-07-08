import bcrypt from 'bcryptjs'

export async function hashString(str: string): Promise<string> {
    const salt = await bcrypt.genSalt(10)

    return await bcrypt.hash(str, salt)
}

export async function compareHash(str: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(str, hash)
}
