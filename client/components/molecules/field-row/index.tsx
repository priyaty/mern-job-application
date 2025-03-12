import { classNames } from "@/utils/class-names";
import React, { useEffect, useRef } from "react";
import styles from "./FieldRow.module.scss";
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
  onChange,
  hideLabel,
  isDisabled,
  clearField,
  readonly,
  textArea,
  textAreaRows,
}) => {
  const inputFieldRef = useRef<HTMLInputElement>(null);
  const textareaFieldRef = useRef<HTMLTextAreaElement>(null);

  const {
    isFocused,
    isPasswordHidden,
    setIsFocused,
    togglePasswordVisibility,
  } = useFieldRow(inputFieldRef, textareaFieldRef, clearField, isDisabled);

  useEffect(() => {
    console.log('change handler referende is created again')
  }, [onChange])

  return (
    <div
      className={classNames(
        `${styles.wrapper} ${className} ${
          showError ? styles["is-error"] : ""
        } ${isDisabled ? styles["is-disabled"] : ""} ${
          readonly ? styles["is-readonly"] : ""
        }`
      )}
      aria-label={labelCopy}
    >
      {!hideLabel && <label htmlFor={id}>{labelCopy}</label>}
      <div
        className={classNames(
          `${styles["input-wrapper"]} ${
            type === "password" ? styles["is-passowrd-field"] : ""
          } ${isFocused ? styles["is-focused"] : ""}`
        )}
      >
        {!textArea && (
          <input
            ref={inputFieldRef}
            type={
              type !== "password"
                ? type
                : isPasswordHidden
                ? "password"
                : "text"
            }
            tabIndex={readonly ? -1 : undefined}
            id={id}
            name={name ? name : id}
            placeholder={placeholder}
            defaultValue={value}
            onChange={(e) => {
              onChange && onChange(e);
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            disabled={isDisabled}
            readOnly={readonly}
          />
        )}
        {textArea && (
          <textarea
            ref={textareaFieldRef}
            id={id}
            name={name ? name : id}
            rows={textAreaRows || 4}
            placeholder={placeholder}
            defaultValue={value}
            onChange={(e) => {
              onChange && onChange(e);
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            disabled={isDisabled}
            readOnly={readonly}
          ></textarea>
        )}
        {type === "password" && (
          <button
            className={classNames(`${styles["show-hide-button"]}`)}
            type="button"
            onClick={togglePasswordVisibility}
          >
            <SvgIcon name={isPasswordHidden ? "password-hidden" : "password"} />
          </button>
        )}
      </div>
      {showError && errorCopy && (
        <p className={styles["error-copy"]}>{errorCopy}</p>
      )}
    </div>
  );
};

export default React.memo(FieldRow);
