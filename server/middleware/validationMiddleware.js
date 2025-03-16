import { body, validationResult } from 'express-validator';
import { StatusCodes } from "http-status-codes";
import User from '../models/UserModel.js';

const salaryRegEx = /^\d+\$\/hr$/;

const withValidationErrors = (validateValues) => {
    return [validateValues, (req, res, next) => {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(StatusCodes.BAD_REQUEST).json({ errors: errors.array() })
        }
        // res.send('User data is valid')
        next();
    }]
}

export const validateLoginInput = withValidationErrors([
    body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('').custom(async (email, {req}) => {
        const user = await User.findOne({email});

        if(!user) {
            throw new Error('User does not exist');
        }
    }),
    body('password').notEmpty().withMessage('Password is required')
])

export const validateRegisterInput = withValidationErrors([
    body('firstName').trim().notEmpty().withMessage('First name is required'),
    body('lastName').trim().notEmpty().withMessage('Last name is required'),
    body('role').trim().notEmpty().withMessage('Role is required'),
    body('location').trim().notEmpty().withMessage('Location is required'),
    body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email format').custom(async(email, { req }) => {
        const user = await User.findOne({email});
    
        if(user){
          throw new Error('Email already exists');
        }
      }),
    body('password').notEmpty().withMessage('Password is required')
        .isLength({ min: 8 }).withMessage('Password should be at least 8 characters long')
])

export const validateUpdateUser = withValidationErrors([
    body('role').trim().notEmpty().withMessage('Role is required'),
    body('location').trim().notEmpty().withMessage('Location is required')
]);

export const validateJobInput = withValidationErrors([
    body('companyName').trim().notEmpty().withMessage('Company name is required'),
    body('role').trim().notEmpty().withMessage('Role is required'),
    body('location').trim().notEmpty().withMessage('Location is required'),
    body('salary').trim().notEmpty().withMessage('Salary is required').bail().matches(salaryRegEx).withMessage('Please provide a valid salary'),
    body('locationType').trim().notEmpty().withMessage('Location Type is required'),
    body('topSkills').isArray().withMessage('Top skills must be an array').custom(skills => {
        if(skills.length === 0) {
            throw new Error('Please select at least 1 skill')
        }
        return true;
    }),
    body('seniorityLevel').trim().notEmpty().withMessage('Seniority is required'),
    body('employmentType').trim().notEmpty().withMessage('Employment Type is required'),
])

export const validatePasswordChangeInput = withValidationErrors([
    body('currentPassword').notEmpty().withMessage('Please provide your current password'),
    body('newPassword').custom((newPasswordValue, { req }) => {

        const request = req.body;

        if(newPasswordValue.length === 0) {
            throw new Error('Please provide your new password')
        }else if(newPasswordValue === request.currentPassword){
            throw new Error('New password cannot be the same current password')
        }else if(newPasswordValue.length < 8){
            throw new Error('Password should be at least 8 characters long.')
        }
        return true;
    }),
    body('confirmPassword').notEmpty().withMessage('Please confirm your new password')
])