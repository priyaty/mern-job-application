import { useEffect, useRef, useState } from "react";

export const useFilterDropdown = (handleSelectedSet: Function, handleSetFilters: Function, id: string) => {
    const hasMounted = useRef(false);
    const [selectedItems, setSelectedItems] = useState<string[]>([]);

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


      setSelectedItems(selectedItemsArr);      
      handleSelectedSet(selectedItemsArr, id);
    };

    useEffect(() => {
      if (!hasMounted.current) {
        handleSetFilters(id)
        hasMounted.current = true;
      }

      return () => {
        setSelectedItems([])
      }
    }, [hasMounted, id])

    return {
        handleSelection
    }
}