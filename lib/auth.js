import jwt from "jsonwebtoken";

const secret = "segredo123";

export function generateToken(user) {
    return jwt.sign(user, secret, {expiresIn: "1d"});
}

export function decodeToken(token) {
    try {
        return jwt.verify(token, secret);
    } catch {
        return null;
    }
}