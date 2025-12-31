import React, { useRef } from "react";
import styles from "./RadioSelectDropdown.module.scss";
import SvgIcon from "@/components/atoms/svg-icon";
import RadioButton from "../radio-button";
import { classNames } from "@/utils/class-names";
import { GenericObjectType } from "@/types/generic.types";
import { useRadioSelectDropdown } from "./RadioSelectDropdown";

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

  const {
    isOpen,
    toggleDropdown,
    selectedValue,
    handleOnSelect,
    preselectionEnabled
  } = useRadioSelectDropdown(wrapperRef, listRef, borderElementRef, handleSelectedItem, clearSelection, preSelectedValue)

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
