import React from 'react'
import styles from './RadioButton.module.scss';
import { classNames } from '@/utils/class-names';

interface RadioButtonProps {
    id: string;
    label: string;
    checked?: boolean;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    name: string;
}

const RadioButton: React.FC<RadioButtonProps> = ({ id, label, checked, onChange, className, name }) => {
  return (
    <div className={classNames(`${styles.wrapper} ${className}`)}>
      <input
        type="radio"
        id={id}
        className={styles["radio-input"]}
        checked={checked}
        onChange={onChange}
        aria-label={label}
        name={name}
      />
      <label htmlFor={id} className={styles["radio-label"]}>
        <span className={styles["radio-custom"]}></span>
        {label}
      </label>
    </div>
  )
}

export default RadioButton