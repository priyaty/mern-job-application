import { RefObject, useEffect, useReducer } from "react";
import { searchFieldInitialState, searchFieldReducer } from "./SearchField.state";

export const useSearchField = (showResetButton?: boolean, showSearchButton?: boolean, handleOnChange?: Function, inputRef?: RefObject<HTMLInputElement>, handleOnKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void) => {

    const [ state, dispatch ] = useReducer(searchFieldReducer, searchFieldInitialState);
    const { searchButtonHidden, searchButtonHiddenCss, isSearchDisabled, resetButtonHidden, resetButtonHiddenCss } = state;
  
    const handleOnInput = (e: React.ChangeEvent<HTMLInputElement>) => {
      handleOnChange && handleOnChange(e);
  
      // dispatch({ type: 'set-search-button-disabled', payload: e.target.value.trim().length < 1 })
    }
    
    const OnEnterKeyDownHandler = (e: React.KeyboardEvent<HTMLInputElement>) => {
      console.log(e.key);
      if(e.key === 'Enter') {
        handleOnKeyDown && handleOnKeyDown(e);
        if(inputRef){
          if(inputRef.current){
            inputRef.current.blur();
          }
        }
      }
    }
  
    useEffect(() => {
      let timeout;
      clearTimeout(timeout);
  
      if(showSearchButton){      
        dispatch({ type: 'set-search-button-hidden', payload: false })
        timeout = setTimeout(() => {
          dispatch({ type: 'set-search-button-hidden-css', payload: false })
        }, 1)
      }else{
        dispatch({ type: 'set-search-button-hidden-css', payload: true })
        timeout = setTimeout(() => {
          dispatch({ type: 'set-search-button-hidden', payload: true })
        }, 200)
      }
    }, [showSearchButton])
  
    useEffect(() => {
      let timeout;
  
      clearTimeout(timeout);
  
      if(showResetButton){
        dispatch({ type: 'set-reset-button-hidden', payload: false })
        timeout = setTimeout(() => {
          dispatch({ type: 'set-reset-button-hidden-css', payload: false })
        }, 1)
      }else{
        dispatch({ type: 'set-reset-button-hidden-css', payload: true })
        timeout = setTimeout(() => {
          dispatch({ type: 'set-reset-button-hidden', payload: true })
        }, 200);
      }
  
    }, [showResetButton])

    return {
        handleOnInput,
        resetButtonHidden,
        resetButtonHiddenCss,
        searchButtonHidden,
        searchButtonHiddenCss,
        isSearchDisabled,
        OnEnterKeyDownHandler
    }
}