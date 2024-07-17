import React from 'react'
import styles from './SearchField.module.scss';
import { classNames } from '@/utils/class-names';
import SvgIcon from '@/components/atoms/svg-icon';
import Button from '../button';

interface SearchFieldProps {
    className?: string;
    ariaLabel: string;
    handleOnChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    value?: string;
    handleOnKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    showSearchButton?: boolean;
    handleSearchClick?: () => void;
}

const SearchField: React.FC<SearchFieldProps> = ({ className, ariaLabel, handleOnChange, value, handleOnKeyDown, showSearchButton, handleSearchClick }) => {

  return (
    <div className={classNames(`${styles.wrapper} ${className}`)} aria-label={ariaLabel}>
        <SvgIcon name="search" className={styles.icon} />
        <input className={styles['input-field']} type="text" placeholder={ariaLabel} onChange={handleOnChange} value={value} onKeyDown={handleOnKeyDown} />
        {(showSearchButton && handleSearchClick) && <Button buttonCopy='Search' shape='rounded' onClick={handleSearchClick} className={styles['search-button']} />}
    </div>
  )
}

export default SearchField