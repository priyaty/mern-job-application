// import useOutsideClick from "@/hook/useOutsideClick";
import { RefObject, useEffect, useReducer, useRef, useState } from "react";
import { filterDropdownInitialState, filterDropdownReducer } from "./FilterDropdown.state";

export const useFilterDropdown = (dropdownRef: RefObject<HTMLDivElement>, listWrapperRef: RefObject<HTMLDivElement>, handleSelectedSet: Function, handleSetFilters: Function, id: string, isClearAll?: boolean, isDropdownClosed?: boolean) => {
    const hasMounted = useRef(false);
    
    const [ state, dispatch ] = useReducer(filterDropdownReducer, filterDropdownInitialState);
    const { selectedItems, toggleDropdown, defaultHeight } = state;

    const handleSelection = (e: React.ChangeEvent<HTMLInputElement>) => {            
      const targetItem = e.target;
      const selectedId = targetItem.id;
      const checkedStatus = targetItem.checked;
  
      const selectedItemsArr = [...selectedItems];
      if (checkedStatus) {
        selectedItemsArr.push(selectedId);
      } else {
        let index = selectedItemsArr.indexOf(selectedId);
  
        if (index > -1) {
          // Check if the item exists in the array
          selectedItemsArr.splice(index, 1); // Remove the item at the specified index
        }
      }

      dispatch({ type: 'set-selected-items', payload: selectedItemsArr })
      
      handleSelectedSet(selectedItemsArr, id);
    };

    const closeDropdown = () => {
      dispatch({ type: 'toggle-dropdown', payload: false })
    }

    const handleDropdownClick = () => {            
      dispatch({ type: 'toggle-dropdown', payload: !toggleDropdown })
    }

    useEffect(() => {
      if(listWrapperRef.current){
        if(toggleDropdown){
          listWrapperRef.current.style.height = defaultHeight+'px';
        }else{
          listWrapperRef.current.style.height = 0+'px';
        }
      }      
    }, [toggleDropdown])

    useEffect(() => {
      if (!hasMounted.current) {
        handleSetFilters(id)
        hasMounted.current = true;
      }

      return () => {
        dispatch({ type: 'set-selected-items', payload: [] })
      }
    }, [hasMounted, id])

    useEffect(() => {
      if(listWrapperRef.current){
        dispatch({ type: 'set-default-height', payload: listWrapperRef.current.scrollHeight })
      }
    }, [])

    useEffect(() => {
      if(isClearAll){        
        dispatch({ type: 'set-selected-items', payload: [] })
      }

      dispatch({ type: 'toggle-dropdown', payload: false })
    }, [isClearAll]);

    useEffect(() => {
      if(isDropdownClosed){
        dispatch({ type: 'toggle-dropdown', payload: false })
      }
    }, [isDropdownClosed])

    useEffect(() => {
      const handleClickOutside = (event: any) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          closeDropdown(); // Close the dropdown if clicking outside
        }
      };
  
      if (toggleDropdown) {
        document.addEventListener('mousedown', handleClickOutside);
      } else {
        document.removeEventListener('mousedown', handleClickOutside);
      }
  
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [toggleDropdown, closeDropdown]);

    return {
        handleSelection,
        toggleDropdown,
        handleDropdownClick,
        selectedItems
    }
}