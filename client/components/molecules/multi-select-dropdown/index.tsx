import React, { useEffect, useRef, useState } from "react";
import styles from "./MultiSelectDropdown.module.scss";
import SvgIcon from "@/components/atoms/svg-icon";
import { classNames } from "@/utils/class-names";
import useOutsideClick from "@/hook/useOutsideClick";
import Checkbox from "../checkbox";

// TODO: Open dropdown on 'enter' when it's in focus

interface MultiSelectDropdownProps {
  options: string[];
  title: string;
  className?: string;
  name: string;
  errorCopy?: string;
  showError?: boolean;
  handleSelectedItem: (itemsArr: string[]) => void;
  clearSelection?: boolean;
  preSelectedValues?: string[];
}

const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
  options,
  title,
  className,
  errorCopy,
  showError,
  handleSelectedItem,
  clearSelection,
  preSelectedValues
}) => {
  const listRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const borderElementRef = useRef<HTMLDivElement>(null);
  const listHeight = useRef<number>(0);
  const wrapperHeight = useRef<number>(0);

  const timer = useRef<NodeJS.Timeout | null>(null); // Use useRef to persist the timer

  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [ preselectionEnabled, setPreselectionEnabled ] = useState<boolean>(false);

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
    setPreselectionEnabled(false)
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

    if(wrapperRef.current){
        if(isOpen){
            listRef.current!.scrollTo(0, 0);
            wrapperRef.current.style.zIndex = "2";
        }else {
            if (timer.current) clearTimeout(timer.current);

            timer.current = setTimeout(() => {
                wrapperRef.current?.removeAttribute("style");
                timer.current = null;
            }, 200)
        }
    }

  }, [isOpen]);

  useEffect(() => {
    setSelectedValues([]);
    setPreselectionEnabled(false)
  }, [clearSelection])

  useEffect(() => {
    if(preSelectedValues && preSelectedValues?.length > 0){      
      setSelectedValues(preSelectedValues);
      setPreselectionEnabled(true)
    }
  }, [preSelectedValues])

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

  return (
    <>
      <div
        className={classNames(
          `${styles.wrapper} ${className} ${isOpen ? styles["is-open"] : ""} ${
            showError ? styles["is-error"] : ""
          }`
        )}
        tabIndex={0}
        ref={wrapperRef}
      >
        <div
          className={styles["external-wrapper"]}
          ref={borderElementRef}
        ></div>
        <div className={styles.header} onClick={toggleDropdown}>
            <div className={styles['title-wrapper']}>
                {selectedValues.length > 0 ? <><span>{title}</span>: {selectedValues.join(", ")}</> : title}
            </div>
          <SvgIcon name="arrow-down" className={styles["arrow-icon"]} />
        </div>
        <div
          className={styles["list-wrapper"]}
          ref={listRef}
          aria-hidden={!isOpen}
          aria-expanded={isOpen}
        >
          <ul className={styles["dropdown-list"]}>
            {options.map((item, index) => (
              <li className={styles["dropdown-item"]} key={item}>
                <Checkbox
                  id={item}
                  label={item}
                  onChange={() => handleOnSelect(item)}
                  className={styles["radio-button"]}
                  checked={preselectionEnabled ? preSelectedValues?.includes(item) : selectedValues.includes(item)}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {showError && errorCopy && (
        <p className={styles["error-copy"]}>{errorCopy}</p>
      )}
    </>
  );
};

export default MultiSelectDropdown;
