import React, { useState } from 'react'
import styles from './SearchField.module.scss';
import { classNames } from '@/utils/class-names';
import SvgIcon from '@/components/atoms/svg-icon';

interface SearchFieldProps {
    className?: string;
    ariaLabel: string;
    handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    clearAll: () => void;
}

const SearchField: React.FC<SearchFieldProps> = ({ className, ariaLabel, handleOnChange, clearAll }) => {

  const [ inputValue, setInputValue ] = useState<string>("");

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    handleOnChange(e)
  }

  const clearField = () => {
    setInputValue("");
    clearAll()
  }

  return (
    <div className={classNames(`${styles.wrapper} ${className}`)} aria-label={ariaLabel}>
        <SvgIcon name="search" className={styles.icon} />
        <input className={styles['input-field']} type="text" placeholder={ariaLabel} onChange={handleInput} value={inputValue} />
        {inputValue.length > 0 && <button className={styles['close-button']} type="button" onClick={clearField}>
          <SvgIcon name="close" className={styles['close-icon']} />
        </button>}
    </div>
  )
}

export default SearchField