import { GenericBooleanObjectType, GenericObjectType } from "@/types/generic.types";

type RegisterTemplateStates = {
    registerData: GenericObjectType;
    confirmPassword: string;
    showErrorStatus: boolean;
    isValidData: boolean;
    resetFields: boolean;
    validFields: GenericBooleanObjectType;
    errors?: any;
}

type Action = { type: 'set-register-data', payload: GenericObjectType }
| { type: 'set-confirm-password', payload: string }
| { type: 'set-show-error-status', payload: boolean }
| { type: 'set-is-valid-data', payload: boolean }
| { type: 'set-valid-fields', payload: GenericBooleanObjectType }
| { type: 'set-reset-fields', payload: boolean }
| { type: 'set-errors', payload: any }


export const registerTemplateReducer = ( state: RegisterTemplateStates, action: Action ): RegisterTemplateStates => {
    switch(action.type){
        case 'set-register-data':
            return { ...state, registerData: action.payload }
        case 'set-confirm-password':
            return { ...state, confirmPassword: action.payload }
        case 'set-show-error-status':
            return { ...state, showErrorStatus: action.payload }
        case 'set-is-valid-data':
            return { ...state, isValidData: action.payload }
        case 'set-valid-fields':
            return { ...state, validFields: action.payload }
        case 'set-reset-fields':
            return { ...state, resetFields: action.payload }
        case 'set-errors':
            return { ...state, errors: action.payload }
        default:
            throw new Error('Uncaught action type')
    }
}

export const initData = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "",
    location: ""
}

export const registerTemplateInitialState: RegisterTemplateStates = {
    registerData: initData,
    confirmPassword: "",
    showErrorStatus: false,
    isValidData: false,
    resetFields: false,
    validFields: {},
}