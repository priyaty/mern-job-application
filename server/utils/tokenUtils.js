import jwt from 'jsonwebtoken';

// update the JWT_SECRET value to something not very simple

export const createJWT = (payload, expiry = process.env.JWT_EXPIRES_IN) => {
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: expiry
    })

    return token;
}