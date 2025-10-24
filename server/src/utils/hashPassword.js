import bcrypt from "bcryptjs";

export async function hashPassword(password, salt) {
    try {
        const hash = await bcrypt.hash(password, salt);
        return hash;
    } catch(err) {
        console.log(`rj_ hashPassword > error - ${err}`);
    }
}

export async function isPasswordCorrect(password, hash) {
    try {
        return await bcrypt.compare(password, hash);
    } catch(err) {
        console.log(`rj_ isPasswordCorrect > error - ${err}`);
    }
}