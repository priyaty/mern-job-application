import { GenericObjectType } from "@/types/generic.types";
import { LoginErrorType, User } from "./authContext";
import { ScreenType } from "@/hook/useScreenType";

export type AuthContextState = {
    isTokenValid: boolean;
    user: User | null;
    loading: boolean | null;
    userProfileData: GenericObjectType | null;
    singleJobData: GenericObjectType | null;
    loginError: LoginErrorType | null;
    screenType: ScreenType | null;
}

// 'loginError' and 'screenTyp' is for the job that was opened to edit / delete

type Action = 
|{ type: 'set-is-token-valid', payload: boolean }
|{ type: 'set-global-user', payload: User | null }
|{ type: 'set-loading', payload: boolean }
|{ type: 'set-user-profile-data', payload: GenericObjectType | null }
|{ type: 'set-single-job-data', payload: GenericObjectType | null }
|{ type: 'set-login-error', payload: LoginErrorType | null }
|{ type: 'set-screen-type', payload: ScreenType | null }

export const authContextReducer = (state: AuthContextState, action: Action) => {
    switch(action.type) {
        case 'set-is-token-valid':
            return { ...state, isTokenValid: action.payload }
        case 'set-global-user':
            return { ...state, user: action.payload }
        case 'set-loading':
            return { ...state, loading: action.payload }
        case 'set-user-profile-data':
            return { ...state, userProfileData: action.payload }
        case 'set-single-job-data':
            return { ...state, singleJobData: action.payload }
        case 'set-login-error':
            return { ...state, loginError: action.payload }
        case 'set-screen-type':
            return { ...state, screenType: action.payload }
        default:
            throw new Error('Unhandled actino type')
    }
}

export const authContextInitialState: AuthContextState = {
    isTokenValid: false,
    user: null,
    loading: null,
    userProfileData: null,
    singleJobData: null,
    loginError: null,
    screenType: null
}