import React, { useEffect, useState } from "react";
import styles from "./SearchField.module.scss";
import { classNames } from "@/utils/class-names";
import SvgIcon from "@/components/atoms/svg-icon";
import Button from "../button";

interface SearchFieldProps {
  className?: string;
  ariaLabel: string;
  handleOnChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string;
  handleOnKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  showSearchButton?: boolean;
  handleSearchClick?: () => void;
  handleResetFilteredData: () => void;
}

const SearchField: React.FC<SearchFieldProps> = ({
  className,
  ariaLabel,
  handleOnChange,
  value,
  handleOnKeyDown,
  showSearchButton,
  handleSearchClick,
  handleResetFilteredData
}) => {

  const [ searchButtonHidden, setSearchButtonHidden ] = useState<boolean>(false);
  const [ searchButtonHiddenCss, setSearchButtonHiddenCss ] = useState<boolean>(false);
  const [ isSearchDisabled, setIsSearchDisabled ] = useState<boolean>(true);

  const handleOnInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleOnChange && handleOnChange(e);

    setIsSearchDisabled(e.target.value.trim().length < 1)
  }

  useEffect(() => {
    let timeout;    

    if(showSearchButton){      
      setSearchButtonHidden(false);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setSearchButtonHiddenCss(false)
      }, 1)
    }else{
      setSearchButtonHiddenCss(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setSearchButtonHidden(true)
      }, 200)
    }
  }, [showSearchButton])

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
      <button type="button" className={styles['reset-button']} onClick={handleResetFilteredData}>
        <SvgIcon name="reset" className={styles['reset-icon']} />
      </button>
      {!searchButtonHidden && handleSearchClick && (
        <Button
          buttonCopy="Search"
          shape="rounded"
          onClick={handleSearchClick}
          className={classNames(`${styles["search-button"]} ${searchButtonHiddenCss ? styles['is-hidden'] : ''}`)}
          disabled={isSearchDisabled}
        />
      )}
    </div>
  );
};

export default SearchField;
