import useOutsideClick from "@/hook/useOutsideClick";
import { RefObject, useEffect, useRef, useState } from "react";

export const useFilterDropdown = (listWrapperRef: RefObject<HTMLDivElement>, handleSelectedSet: Function, handleSetFilters: Function, id: string, isClearAll?: boolean, isDropdownClosed?: boolean) => {
    const hasMounted = useRef(false);
    const [selectedItems, setSelectedItems] = useState<string[]>([]);
    const [ toggleDropdown, setToggleDropdown ] = useState<boolean>(false);
    const [ defaultHeight, setDefaultHeight ] = useState<number>(0);

    const handleSelection = (e: React.ChangeEvent<HTMLInputElement>) => {            
      const targetItem = e.target;
      const selectedId = targetItem.id;
      const checkedStatus = targetItem.checked;
  
      const selectedItemsArr = [...selectedItems];
      setToggleDropdown(false)
      if (checkedStatus) {
        selectedItemsArr.push(selectedId);
      } else {
        let index = selectedItemsArr.indexOf(selectedId);
  
        if (index > -1) {
          // Check if the item exists in the array
          selectedItemsArr.splice(index, 1); // Remove the item at the specified index
        }
      }

      setSelectedItems(selectedItemsArr);
      // console.log(selectedItemsArr);
      
      handleSelectedSet(selectedItemsArr, id);
    };

    // const closeDropdown = () => {
    //   setToggleDropdown(false);
    // }

    // TODO: this hook does not work correctly
    // useOutsideClick(listWrapperRef, closeDropdown);

    const handleDropdownClick = () => {            
      setToggleDropdown(!toggleDropdown)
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
        setSelectedItems([])
      }
    }, [hasMounted, id])

    useEffect(() => {
      if(listWrapperRef.current){
        setDefaultHeight(listWrapperRef.current.scrollHeight)
      }
    }, [])

    useEffect(() => {
      if(isClearAll){        
        setSelectedItems([]);
      }

      setToggleDropdown(false)
    }, [isClearAll]);

    useEffect(() => {
      if(isDropdownClosed){
        setToggleDropdown(false)
      }
    }, [isDropdownClosed])

    return {
        handleSelection,
        toggleDropdown,
        handleDropdownClick,
        selectedItems
    }
}