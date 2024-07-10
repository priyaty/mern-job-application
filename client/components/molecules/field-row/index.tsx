import { classNames } from "@/utils/class-names";
import React from "react";
import styles from './FieldRow.module.scss';
import SvgIcon from "@/components/atoms/svg-icon";
import { FieldRowProps } from "./FieldRow.types";
import { useFieldRow } from "./FieldRow";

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
  hideLabel
}) => {
  const { isFocused, isPasswordHidden, setIsFocused, togglePasswordVisibility } = useFieldRow();

  return (
    <div className={classNames(`${styles.wrapper} ${styles['col-'+cols]} ${className}`)} aria-label={labelCopy}>
      {!hideLabel && <label htmlFor={id}>{labelCopy}</label>}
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