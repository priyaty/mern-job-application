export type FilterDropdownState = {
    selectedItems: string[];
    toggleDropdown: boolean;
    defaultHeight: number
}

type Action =
|{ type: 'set-selected-items', payload: string[] }
|{ type: 'toggle-dropdown', payload: boolean }
|{ type: 'set-default-height', payload: number }

export const filterDropdownReducer = (state: FilterDropdownState, action: Action): FilterDropdownState => {
    switch(action.type){
        case 'set-selected-items':
            return { ...state, selectedItems: action.payload }
        case 'toggle-dropdown':
            return { ...state, toggleDropdown: action.payload }
        case 'set-default-height':
            return { ...state, defaultHeight: action.payload }
        default:
            throw new Error('Uncaught action type')
    }
}

export const filterDropdownInitialState: FilterDropdownState = {
    selectedItems: [],
    toggleDropdown: false,
    defaultHeight: 0
}