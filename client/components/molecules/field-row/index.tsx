import { classNames } from "@/utils/class-names";
import React, { useRef } from "react";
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
  hideLabel,
  isDisabled,
  clearField,
  readonly
}) => {
  const inputFieldRef = useRef<HTMLInputElement>(null);

  const { isFocused, isPasswordHidden, setIsFocused, togglePasswordVisibility } = useFieldRow(inputFieldRef, clearField, isDisabled);

  return (
    <div className={classNames(`${styles.wrapper} ${styles['col-'+cols]} ${className} ${showError ? styles['is-error'] : ""} ${isDisabled ? styles['is-disabled'] : ""} ${readonly ? styles['is-readonly'] : ""}`)} aria-label={labelCopy}>
      {!hideLabel && <label htmlFor={id}>{labelCopy}</label>}
      <div className={classNames(`${styles['input-wrapper']} ${type === "password" ? styles['is-passowrd-field'] : ""} ${isFocused ? styles['is-focused'] : ''}`)}>
        <input
          ref={inputFieldRef}
          type={type !== 'password' ? type : (isPasswordHidden ? 'password' : 'text')}
          id={id}
          name={name ? name : id}
          placeholder={placeholder}
          defaultValue={value}
          onChange={(e) => {onChange && onChange(id, e)}}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={isDisabled}
          readOnly={readonly}
        />
        {type === 'password' && <button className={classNames(`${styles['show-hide-button']}`)} type="button" onClick={togglePasswordVisibility}>
          <SvgIcon name={isPasswordHidden ? "password-hidden" : "password"} />
        </button>}
      </div>
      {(showError && errorCopy) && <p className={styles['error-copy']}>{errorCopy}</p>}
    </div>
  );
};

export default FieldRow;