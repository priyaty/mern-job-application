import React, { useEffect, useRef, useState } from "react";
import styles from "./RadioSelectDropdown.module.scss";
import SvgIcon from "@/components/atoms/svg-icon";
import RadioButton from "../radio-button";
import { classNames } from "@/utils/class-names";
import useOutsideClick from "@/hook/useOutsideClick";

interface RadioSelectDropdownProps {
  options: string[];
  title: string;
  className?: string;
  name: string;
  errorCopy?: string;
  showError?: boolean;
  handleSelectedItem: (item: string) => void;
}

const RadioSelectDropdown: React.FC<RadioSelectDropdownProps> = ({
  options,
  title,
  className,
  name,
  errorCopy,
  showError,
  handleSelectedItem
}) => {
  const listRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const borderElementRef = useRef<HTMLDivElement>(null);
  const listHeight = useRef<number>(0);
  const wrapperHeight = useRef<number>(0);

  const [selectedValues, setSelectedValues] = useState<string>("");
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const closeDropdown = () => {
    setIsOpen(false);
  };

  const handleOnSelect = (value: string) => {
    // let selectedItemsCopy = [...selectedValues];
    // if (selectedItemsCopy.includes(value)) {
    //   selectedItemsCopy = selectedItemsCopy.filter((item) => item !== value);
    // } else {
    //   selectedItemsCopy = [...selectedItemsCopy, value];
    // }
    
    setSelectedValues(value);
    handleSelectedItem(value);
    closeDropdown();
  };

  useOutsideClick(wrapperRef, closeDropdown, isOpen);

  useEffect(() => {
    // NOTE: These values should also be updated on resize. Add the dependency for the same in the dependency array of this useEffect

    if (listRef.current) {
      listHeight.current = listRef.current.scrollHeight;
    }

    if (wrapperRef.current) {
      wrapperHeight.current = wrapperRef.current.scrollHeight;
    }
  }, []);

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
  }, [isOpen]);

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
          {selectedValues.length > 0 ? `${title}: ${selectedValues}` : title}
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
                <RadioButton
                  id={item}
                  label={item}
                  onChange={() => handleOnSelect(item)}
                  name={name}
                  className={styles["radio-button"]}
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

export default RadioSelectDropdown;
