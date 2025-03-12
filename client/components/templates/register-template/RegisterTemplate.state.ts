import { UserDataTypes } from "./RegisterTemplate.types"

type RegisterTemplateStates = {
    registerData: UserDataTypes;
    confirmPassword: string;
    showErrorStatus: boolean;
    isValidData: boolean;
    resetFields: boolean;
}

type Action = { type: 'set-register-data', payload: UserDataTypes }
| { type: 'set-confirm-password', payload: string }
| { type: 'set-show-error-status', payload: boolean }
| { type: 'set-is-valid-data', payload: boolean }
| { type: 'set-reset-fields', payload: boolean }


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
        case 'set-reset-fields':
            return { ...state, resetFields: action.payload }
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
    resetFields: false
}