import { classNames } from "@/utils/class-names";
import React, { useState } from "react";
import styles from './FieldRow.module.scss';
import SvgIcon from "@/components/atoms/svg-icon";

interface FieldRowDataProps {
  type: "text" | "email" | "phone" | "password";
  name?: string;
  id: string;
  placeholder: string;
  labelCopy: string;
  value?: string;
  notMandatory?: boolean;
  errorCopy?: string;
  showError?: boolean;
}

interface FieldRowProps extends FieldRowDataProps {
  className?: string;
  cols: "3" | "6" | "12";
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
const FieldRow: React.FC<FieldRowProps> = ({
  type,
  name,
  id,
  placeholder,
  labelCopy,
  value,
  notMandatory,
  errorCopy,
  showError,
  className,
  cols,
  onChange,
}) => {

  const [ isPasswordHidden, setIsPasswordHidden ] = useState<boolean>(true);
  const [isFocused, setIsFocused] = useState<boolean>(false);

  const togglePasswordVisibility = () => {
    setIsPasswordHidden(!isPasswordHidden);
  }

  return (
    <div className={classNames(`${styles.wrapper} ${styles['col-'+cols]} ${className}`)}>
      <label htmlFor={id}>{labelCopy}</label>
      <div className={classNames(`${styles['input-wrapper']} ${type === "password" ? styles['is-passowrd-field'] : ""} ${isFocused ? styles['is-focused'] : ''}`)}>
        <input
          type={type !== 'password' ? type : (isPasswordHidden ? 'password' : 'text')}
          id={id}
          name={name ? name : id}
          placeholder={placeholder}
          defaultValue={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {type === 'password' && <button className={classNames(`${styles['show-hide-button']}`)} type="button" onClick={togglePasswordVisibility}>
          <SvgIcon name={isPasswordHidden ? "password-hidden" : "password"} />
        </button>}
      </div>
    </div>
  );
};

export default FieldRow;