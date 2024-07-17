import React from "react";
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
}) => {
  const {
    handleOnInput,
    resetButtonHidden,
    resetButtonHiddenCss,
    searchButtonHidden,
    searchButtonHiddenCss,
    isSearchDisabled,
  } = useSearchField(showResetButton, showSearchButton, handleOnChange);

  return (
    <div
      className={classNames(`${styles.wrapper} ${className}`)}
      aria-label={ariaLabel}
    >
      <SvgIcon name="search" className={styles.icon} />
      <input
        className={styles["input-field"]}
        type="text"
        placeholder={ariaLabel}
        onChange={handleOnInput}
        value={value}
        onKeyDown={handleOnKeyDown}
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
          buttonCopy="Search"
          shape="rounded"
          onClick={handleSearchClick}
          className={classNames(
            `${styles["search-button"]} ${
              searchButtonHiddenCss ? styles["is-hidden"] : ""
            }`
          )}
          disabled={isSearchDisabled}
        />
      )}
    </div>
  );
};

export default SearchField;
