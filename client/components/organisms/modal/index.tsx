import React, { useEffect, useState } from "react";
import styles from "./modal.module.scss";
import Button from "@/components/molecules/button";
import { classNames } from "@/utils/class-names";

interface ModalProps {
  message: string;
  primaryCtaCopy: string;
  primaryCtaHandler: () => void;
  secondaryCtaCopy?: string;
  secondaryCtaHandler?: () => void;
  handleClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({
  message,
  primaryCtaCopy,
  primaryCtaHandler,
  secondaryCtaCopy,
  secondaryCtaHandler,
  handleClose,
}) => {
    
    const [ isVisible, setIsVisible ] = useState(false);
    
    useEffect(() => {
        let timer: NodeJS.Timeout;

        timer = setTimeout(() => {
            setIsVisible(true);
            clearTimeout(timer);
        }, 1)

    }, [])

  return (
    <div className={classNames(`${styles.overlay} ${isVisible ? styles['is-visible'] : ''}`)} onClick={handleClose}>
      <div className={styles.wrapper}>
        <button className={styles['close-button']} onClick={handleClose}>x</button>
        <p className={styles.message}>{message}</p>
        <div className={styles["cta-wrapper"]}>
          <Button buttonCopy={primaryCtaCopy} onClick={primaryCtaHandler} className={styles.cta} />
          {secondaryCtaCopy && secondaryCtaHandler && (
            <Button
              buttonCopy={secondaryCtaCopy}
              onClick={secondaryCtaHandler}
              className={styles.cta}
              theme="bordered"
            />
          )}
        </div>
      </div>
    </div>
  );
};
