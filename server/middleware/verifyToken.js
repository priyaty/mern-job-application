import { StatusCodes } from "http-status-codes";
import jwt from "jsonwebtoken";
import { createJWT } from "../utils/tokenUtils.js";

/* 
    ==== **** For HTTP-ONLY cookie tokens **** ====

    export const verifyToken = (req, res, next) => {
    const { token, refreshToken } = req.cookies;
    const jwtSecret = process.env.JWT_SECRET;

    try {
        const decoded = jwt.verify(token, jwtSecret);
        req.decoded = decoded;
        next();
    } catch {
        try {
            const decodedRefresh = jwt.verify(refreshToken, jwtSecret);
            const newAccessToken = createJWT(decodedRefresh, jwtSecret);

            res.cookie('token', newAccessToken, {
                httpnly: true,
                maxAge: 900000,
                path: '/'
            });

            req.decoded = decodedRefresh;
        } catch {
            res.clearCookie('token', { path: '/' });
            res.clearCookie('refreshToken', { path: '/' });

            return res.status(StatusCodes.UNAUTHORIZED).json({ isAuthenticated: false, cookieReceived: req.cookies })
        }
    }
}

*/

export const verifyToken = (req, res, next) => {
  const accessToken = req.header("Authorization")?.replace("Bearer ", "");
  const refreshToken = req.header("x-refresh-token");
  const jwtSecret = process.env.JWT_SECRET;
  
  if (!accessToken) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ isAuthenticated: false });
  }
  
  try {
    const decoded = jwt.verify(accessToken, jwtSecret);
    req.decoded = decoded;
    next();
  } catch {
    if (!refreshToken) {
      return res.status(StatusCodes.UNAUTHORIZED).json({ isAuthenticated: false });
    }

    try {
      const decodedRefresh = jwt.verify(refreshToken, jwtSecret);
      const newAccessToken = createJWT(decodedRefresh, jwtSecret);

      res.setHeader("Authorization", `Bearer ${newAccessToken}`);

      req.decoded = decodedRefresh;
      next();
    } catch {
      res.setHeader("Authorization", "");
      res.setHeader("x-refresh-token", "");

      return res.status(StatusCodes.UNAUTHORIZED).json({ isAuthenticated: false });
    }
  }
};
