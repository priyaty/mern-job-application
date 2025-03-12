import { body, validationResult } from 'express-validator';
import { StatusCodes } from "http-status-codes";
import User from '../models/UserModel.js'

const withValidationErrors = (validateValues) => {
    return [validateValues, (req, res, next) => {
        console.log(req);
        const errors = validationResult(req);
        if(!errors.isEmpty){
            return res.status(StatusCodes.BAD_REQUEST).json({ errors: errors.array() })
        }

        res.send('User data is valid')
    }]
}

export const validateRegisterInput = withValidationErrors([
    body('firstName').trim().notEmpty().withMessage('First Name is required'),
    body('lastName').trim().notEmpty().withMessage('Last Name is required'),
    body('role').trim().notEmpty().withMessage('Role is required'),
    body('location').trim().notEmpty().withMessage('Location is required'),
    body('email').trim().notEmpty('Email is reuired')
    .isEmail().withMessage('Email is not valid')
    .custom(async(email) => {
        const user = User.findOne({ email });

        if(user){
            throw new Error('Email address already exists')
        }
    }),
    body('passoword').notEmpty().withMessage('Password is required')
        .isLength({ min: 8 }).withMessage('Password should be at least 8 characters long')
])