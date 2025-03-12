import { GenericObjectType } from "@/types/generic.types"

type LoginTemplateStates = {
    loginData: GenericObjectType;
    showErrorStatus: boolean;
    isValidData: boolean;
}

type Action = { type: 'set-login-data', payload: GenericObjectType }
| { type: 'set-show-error-status', payload: boolean }
| { type: 'set-is-valid-data', payload: boolean }

export const loginTemplateReducer = ( state: LoginTemplateStates, action: Action ): LoginTemplateStates => {
    switch(action.type){
        case 'set-login-data':
            return { ...state, loginData: action.payload }
        case 'set-show-error-status':
            return { ...state, showErrorStatus: action.payload }
        case 'set-is-valid-data':
            return { ...state, isValidData: action.payload }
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
    isValidData: false
}