import React, { useRef } from "react";
import styles from "./MultiSelectDropdown.module.scss";
import SvgIcon from "@/components/atoms/svg-icon";
import { classNames } from "@/utils/class-names";
import Checkbox from "../checkbox";
import { useMultiSelectDropdown } from "./MultiSelectDropdown";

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
  preSelectedValues,
}) => {
  const listRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const borderElementRef = useRef<HTMLDivElement>(null);

  const {
    isOpen,
    toggleDropdown,
    selectedValues,
    handleOnSelect,
    preselectionEnabled,
  } = useMultiSelectDropdown(
    wrapperRef,
    listRef,
    borderElementRef,
    handleSelectedItem,
    clearSelection,
    preSelectedValues
  );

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
          <div className={styles["title-wrapper"]}>
            {selectedValues.length > 0 ? (
              <>
                <span>{title}</span>: {selectedValues.join(", ")}
              </>
            ) : (
              title
            )}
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
                  checked={
                    preselectionEnabled
                      ? preSelectedValues?.includes(item)
                      : selectedValues.includes(item)
                  }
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
