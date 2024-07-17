import React, { useEffect, useReducer } from "react";
import styles from "./SearchField.module.scss";
import { classNames } from "@/utils/class-names";
import SvgIcon from "@/components/atoms/svg-icon";
import Button from "../button";
import { searchFieldInitialState, searchFieldReducer } from "./SearchField.state";

interface SearchFieldProps {
  className?: string;
  ariaLabel: string;
  handleOnChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string;
  handleOnKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  showSearchButton?: boolean;
  handleSearchClick?: () => void;
  handleResetFilteredData?: () => void;
  showResetButton?: boolean;
}

const SearchField: React.FC<SearchFieldProps> = ({
  className,
  ariaLabel,
  handleOnChange,
  value,
  handleOnKeyDown,
  showSearchButton,
  handleSearchClick,
  handleResetFilteredData,
  showResetButton
}) => {

  const [ state, dispatch ] = useReducer(searchFieldReducer, searchFieldInitialState);
  const { searchButtonHidden, searchButtonHiddenCss, isSearchDisabled, resetButtonHidden, resetButtonHiddenCss } = state;

  const handleOnInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleOnChange && handleOnChange(e);

    dispatch({ type: 'set-search-button-disabled', payload: e.target.value.trim().length < 1 })
  }

  useEffect(() => {
    let timeout;
    clearTimeout(timeout);

    if(showSearchButton){      
      dispatch({ type: 'set-search-button-hidden', payload: false })
      timeout = setTimeout(() => {
        dispatch({ type: 'set-search-button-hidden-css', payload: false })
      }, 1)
    }else{
      dispatch({ type: 'set-search-button-hidden-css', payload: true })
      timeout = setTimeout(() => {
        dispatch({ type: 'set-search-button-hidden', payload: true })
      }, 200)
    }
  }, [showSearchButton])

  useEffect(() => {
    let timeout;

    clearTimeout(timeout);

    if(showResetButton){
      dispatch({ type: 'set-reset-button-hidden', payload: false })
      timeout = setTimeout(() => {
        dispatch({ type: 'set-reset-button-hidden-css', payload: false })
      }, 1)
    }else{
      dispatch({ type: 'set-reset-button-hidden-css', payload: true })
      timeout = setTimeout(() => {
        dispatch({ type: 'set-reset-button-hidden', payload: true })
      }, 200);
    }

  }, [showResetButton])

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

      {(!resetButtonHidden && handleResetFilteredData) && <button type="button" className={classNames(`${styles['reset-button']} ${resetButtonHiddenCss ? styles['is-hidden'] : ''}`)} onClick={handleResetFilteredData} >
        <SvgIcon name="reset" className={styles['reset-icon']} />
      </button>}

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
