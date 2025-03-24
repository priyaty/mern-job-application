import useOutsideClick from "@/hook/useOutsideClick";
import { RefObject, useEffect, useRef, useState } from "react";

export const useMultiSelectDropdown = (
  wrapperRef: RefObject<HTMLDivElement>,
  listRef: RefObject<HTMLDivElement>,
  borderElementRef: RefObject<HTMLDivElement>,
  handleSelectedItem: (itemsArr: string[]) => void,
  clearSelection?: boolean,
  preSelectedValues?: string[]
) => {
  const listHeight = useRef<number>(0);
  const wrapperHeight = useRef<number>(0);

  const timer = useRef<NodeJS.Timeout | null>(null); // Use useRef to persist the timer

  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [preselectionEnabled, setPreselectionEnabled] =
    useState<boolean>(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const closeDropdown = () => {
    setIsOpen(false);
  };

  const handleOnSelect = (value: string) => {
    let selectedItemsCopy = [...selectedValues];
    if (selectedItemsCopy.includes(value)) {
      selectedItemsCopy = selectedItemsCopy.filter((item) => item !== value);
    } else {
      selectedItemsCopy = [...selectedItemsCopy, value];
    }

    setSelectedValues(selectedItemsCopy);
    handleSelectedItem(selectedItemsCopy);
    setPreselectionEnabled(false);
  };

  useOutsideClick(wrapperRef, closeDropdown, isOpen);

  useEffect(() => {
    if (listRef.current && borderElementRef.current) {
      if (isOpen) {
        listRef.current.style.height = listHeight.current + "px";
        borderElementRef.current.style.height =
          wrapperHeight.current + listHeight.current + "px";
      } else {
        listRef.current.style.height = 0 + "px";
        borderElementRef.current.style.height = wrapperHeight.current + "px";
      }
    }

    if (wrapperRef.current) {
      if (isOpen) {
        listRef.current!.scrollTo(0, 0);
        wrapperRef.current.style.zIndex = "2";
      } else {
        if (timer.current) clearTimeout(timer.current);

        timer.current = setTimeout(() => {
          wrapperRef.current?.removeAttribute("style");
          timer.current = null;
        }, 200);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedValues([]);
    setPreselectionEnabled(false);
  }, [clearSelection]);

  useEffect(() => {
    if (preSelectedValues && preSelectedValues?.length > 0) {
      setSelectedValues(preSelectedValues);
      setPreselectionEnabled(true);
    }
  }, [preSelectedValues]);

  useEffect(() => {
    // NOTE: These values should also be updated on resize. Add the dependency for the same in the dependency array of this useEffect

    if (listRef.current) {
      listHeight.current = listRef.current.scrollHeight;
    }

    if (wrapperRef.current) {
      wrapperHeight.current = wrapperRef.current.scrollHeight;
    }

    // Cleanup on unmount
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return {
    isOpen,
    toggleDropdown,
    selectedValues,
    handleOnSelect,
    preselectionEnabled
  };
};
