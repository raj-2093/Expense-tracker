import { User } from "../models/user.model.js"

export const generateAccessAndRefreshTokens = async (userId) => {
    try {
        const user = await User.findById(userId);
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        return {accessToken, refreshToken}
    } catch(error) {
        console.log(`rj_ generateAccessAndRefreshTokens > error - ${error}`)
    }
}