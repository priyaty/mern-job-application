import React, { useEffect, useRef, useState } from "react";
import styles from "./RadioSelectDropdown.module.scss";
import SvgIcon from "@/components/atoms/svg-icon";
import RadioButton from "../radio-button";
import { classNames } from "@/utils/class-names";
import useOutsideClick from "@/hook/useOutsideClick";
import { GenericObjectType } from "@/types/generic.types";

// TODO: Open dropdown on 'enter' when it's in focus

interface RadioSelectDropdownProps {
  options: GenericObjectType;
  title: string;
  className?: string;
  name: string;
  errorCopy?: string;
  showError?: boolean;
  handleSelectedItem: (item: string) => void;
  clearSelection?: boolean;
  preSelectedValue?: string;
}

const RadioSelectDropdown: React.FC<RadioSelectDropdownProps> = ({
  options,
  title,
  className,
  name,
  errorCopy,
  showError,
  handleSelectedItem,
  clearSelection,
  preSelectedValue
}) => {
  const listRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const borderElementRef = useRef<HTMLDivElement>(null);
  const listHeight = useRef<number>(0);
  const wrapperHeight = useRef<number>(0);

  const timer = useRef<NodeJS.Timeout | null>(null); // Use useRef to persist the timer

  const [selectedValue, setSelectedValue] = useState<string>("");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [ preselectionEnabled, setPreselectionEnabled ] = useState<boolean>(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const closeDropdown = () => {
    setIsOpen(false);
  };

  const handleOnSelect = (value: string) => {
    setSelectedValue(value);
    handleSelectedItem(value);
    setPreselectionEnabled(false)
    closeDropdown();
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
    setPreselectionEnabled(false)
    setSelectedValue('')
  }, [clearSelection])

  useEffect(() => {
    if(preSelectedValue) {
      setSelectedValue(preSelectedValue);
      setPreselectionEnabled(true)
    }
  }, [preSelectedValue])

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
          {selectedValue.length > 0 ? <><span className={styles['selected-title']}>{title}:</span><span className={styles['selected-values']}>{options[selectedValue]}</span></> : title}
          <SvgIcon name="arrow-down" className={styles["arrow-icon"]} />
        </div>
        <div
          className={styles["list-wrapper"]}
          ref={listRef}
          aria-hidden={!isOpen}
          aria-expanded={isOpen}
        >
          <ul className={styles["dropdown-list"]}>
            {Object.keys(options).map((key) => (
              <li className={styles["dropdown-item"]} key={key}>
                <RadioButton
                  id={key}
                  label={options[key]}
                  onChange={() => handleOnSelect(key)}
                  name={name}
                  className={styles["radio-button"]}
                  checked={preselectionEnabled ? key === preSelectedValue : selectedValue === key}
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
