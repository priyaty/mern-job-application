export type SearchFieldReducerState = {
    searchButtonHidden: boolean;
    searchButtonHiddenCss: boolean;
    isSearchDisabled: boolean;
    resetButtonHidden: boolean;
    resetButtonHiddenCss: boolean;
}

type Action = 
| { type: 'set-search-button-hidden', payload: boolean }
| { type: 'set-search-button-hidden-css', payload: boolean }
| { type: 'set-search-button-disabled', payload: boolean }
| { type: 'set-reset-button-hidden', payload: boolean }
| { type: 'set-reset-button-hidden-css', payload: boolean }

export const searchFieldReducer = (state: SearchFieldReducerState, action: Action): SearchFieldReducerState => {
    switch(action.type){
        case 'set-search-button-hidden':
            return { ...state, searchButtonHidden: action.payload }
        case 'set-search-button-hidden-css':
            return { ...state, searchButtonHiddenCss: action.payload }
        case 'set-search-button-disabled':
            return { ...state, isSearchDisabled: action.payload }
        case 'set-reset-button-hidden':
            return { ...state, resetButtonHidden: action.payload }
        case 'set-reset-button-hidden-css':
            return { ...state, resetButtonHiddenCss: action.payload }
        default:
            throw new Error('Uncaught action type')
    }
}

export const searchFieldInitialState: SearchFieldReducerState = {
    searchButtonHidden: false,
    searchButtonHiddenCss: false,
    isSearchDisabled: false,
    resetButtonHidden: false,
    resetButtonHiddenCss: false
}