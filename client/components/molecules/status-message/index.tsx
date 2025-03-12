import React from "react";
import styles from './StatusMessage.module.scss'
import { classNames } from "@/utils/class-names";

type StatusMessageType = {
    className?: string;
    children: React.ReactNode;
    isError?: boolean;
    isSuccess?: boolean;
}

const StatusMessage: React.FC<StatusMessageType> = ({ className, isError, isSuccess, children }) => {
  return (
    <div className={classNames(`${styles.wrapper} ${className ? className : ""}`)}>
      <p
        className={classNames(
          `${styles["status-message"]} ${
            isSuccess ? styles["is-success"] : ""
          } ${isError ? styles["is-error"] : ""}`
        )}
      >
        {children}
      </p>
    </div>
  );
};

export default StatusMessage;
