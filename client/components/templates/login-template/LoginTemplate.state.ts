import { GenericObjectType } from "@/types/generic.types"

type LoginErrorType = {
    beError?: string;
    fieldErrors?: GenericObjectType;
}

type LoginTemplateStates = {
    loginData: GenericObjectType;
    showErrorStatus: boolean;
    isValidData: boolean;
    loginError: LoginErrorType | null;
}

type Action = { type: 'set-login-data', payload: GenericObjectType }
| { type: 'set-show-error-status', payload: boolean }
| { type: 'set-is-valid-data', payload: boolean }
| { type: 'set-login-error-message', payload: LoginErrorType | null }

export const loginTemplateReducer = ( state: LoginTemplateStates, action: Action ): LoginTemplateStates => {
    switch(action.type){
        case 'set-login-data':
            return { ...state, loginData: action.payload }
        case 'set-show-error-status':
            return { ...state, showErrorStatus: action.payload }
        case 'set-is-valid-data':
            return { ...state, isValidData: action.payload }
        case 'set-login-error-message':
            return { ...state, loginError: action.payload }
        default:
            throw new Error('Uncaught action type')
    }
}

export const loginTemplateInitalState: LoginTemplateStates = {
    loginData: {
        email: "",
        password: ""
    },
    showErrorStatus: false,
    isValidData: false,
    loginError: null 
}