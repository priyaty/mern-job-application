import jwt from 'jsonwebtoken';

// update the JWT_SECRET value to something not very simple

export const createJWT = (payload) => {
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    })

    return token;
}