import React from 'react'
import styles from './Checkbox.module.scss';

interface CheckboxProps {
    id: string;
    label: string;
    checked?: boolean;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ id, label, checked, onChange, className }) => {
  return (
    <div className={`${styles.wrapper} ${className}`}>
      <input
        type="checkbox"
        id={id}
        className={styles["checkbox-input"]}
        checked={checked}
        onChange={onChange}
        aria-label={label}
      />
      <label htmlFor={id} className={styles["checkbox-label"]}>
        <span className={styles["checkbox-custom"]}></span>
        {label}
      </label>
    </div>
  )
}

export default Checkbox