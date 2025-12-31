import React, { useRef } from "react";
import styles from "./SearchField.module.scss";
import { classNames } from "@/utils/class-names";
import SvgIcon from "@/components/atoms/svg-icon";
import Button from "../button";
import { useSearchField } from "./SearchField";
import { SearchFieldProps } from "./SearchField.types";

const SearchField: React.FC<SearchFieldProps> = ({
  className,
  ariaLabel,
  handleOnChange,
  value,
  handleOnKeyDown,
  showSearchButton,
  handleSearchClick,
  handleResetFilteredData,
  showResetButton,
  disableSearchButton
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    handleOnInput,
    resetButtonHidden,
    resetButtonHiddenCss,
    searchButtonHidden,
    searchButtonHiddenCss,
    OnEnterKeyDownHandler
  } = useSearchField(showResetButton, showSearchButton, handleOnChange, inputRef, handleOnKeyDown);

  return (
    <div
      className={classNames(`${styles.wrapper} ${className}`)}
      aria-label={ariaLabel}
    >
      <SvgIcon name="search" className={styles.icon} />
      <input
        ref={inputRef}
        className={styles["input-field"]}
        type="text"
        placeholder={ariaLabel}
        onChange={handleOnInput}
        value={value}
        onKeyDown={OnEnterKeyDownHandler}
      />

      {!resetButtonHidden && handleResetFilteredData && (
        <button
          type="button"
          className={classNames(
            `${styles["reset-button"]} ${
              resetButtonHiddenCss ? styles["is-hidden"] : ""
            }`
          )}
          onClick={handleResetFilteredData}
        >
          <SvgIcon name="reset" className={styles["reset-icon"]} />
        </button>
      )}

      {!searchButtonHidden && handleSearchClick && (
        <Button
          shape="rounded"
          onClick={handleSearchClick}
          className={classNames(
            `${styles["search-button"]} ${
              searchButtonHiddenCss ? styles["is-hidden"] : ""
            }`
          )}
          disabled={disableSearchButton}
        >
          <span className={styles['search-button__copy']}>Search</span>
          <SvgIcon name="search" className={styles['search-button__icon']} />
          </Button>
      )}
    </div>
  );
};

export default SearchField;
