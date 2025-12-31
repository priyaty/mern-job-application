import { GenericObjectType } from "@/types/generic.types";

export type ProfileReducerState = {
    user: GenericObjectType | null;
    newData: GenericObjectType | null;
    disableSubmit: boolean;
    successState: string;
    errorMessage: string;
}

type Action = 
|{ type: 'set-user', payload: GenericObjectType | null }
|{ type: 'set-new-data', payload: GenericObjectType | null }
|{ type: 'set-disable-submit', payload: boolean }
|{ type: 'set-success-state', payload: string }
|{ type: 'set-error-message', payload: string }

export const profileReducer = (state: ProfileReducerState, action: Action) => {
    switch(action.type) {
        case 'set-user':
            return { ...state, user: action.payload }
        case 'set-new-data':
            return { ...state, newData: action.payload }
        case 'set-disable-submit':
            return { ...state, disableSubmit: action.payload }
        case 'set-success-state':
            return { ...state, successState: action.payload }
        case 'set-error-message':
            return { ...state, errorMessage: action.payload }
        default:
            throw new Error('Unhandled action type')
    }
}

export const profileInitialState: ProfileReducerState = {
    user: null,
    newData: null,
    disableSubmit: true,
    successState: "",
    errorMessage: ""
}