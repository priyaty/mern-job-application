import { StatusCodes } from "http-status-codes";
import CryptoJS from "crypto-js";

export const decryptRequestBody = async (req, res, next) => {
    
    try {
        const receivedData = req.body.data;
        const bytes = CryptoJS.AES.decrypt(receivedData, process.env.CRYPTO_KEY);
        const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
        req.body = decryptedData;
        next();
    } catch (error) {
        res.status(StatusCodes.NOT_FOUND).json({ msg: 'Unable to check data' })
    }
}