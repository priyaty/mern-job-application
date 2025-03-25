import React, { ReactNode } from "react";
import styles from "./LoginSignupCard.module.scss";
import { classNames } from "@/utils/class-names";
import Link from "next/link";
import Form from "../temp-form";
import Button from "@/components/molecules/button";

interface LoginSignupProps {
  title: string;
  secondaryCopy?: string;
  secondaryLink?: string;
  secondaryLinkCopy?: string;
  children: ReactNode;
  className?: string;
  onSubmit: () => void;
  ctaCopy?: string;
  buttonDisabled?: boolean;
}

const LoginSignupCard: React.FC<LoginSignupProps> = ({
  children,
  title,
  secondaryCopy,
  secondaryLink,
  secondaryLinkCopy,
  className,
  onSubmit,
  ctaCopy,
  buttonDisabled
}) => {
  return (
    <div className={classNames(`${styles.wrapper} ${className}`)}>
      <h1 className={classNames(`h1 ${styles["form-title"]}`)}>{title}</h1>
      <div className={classNames(`${styles["form-wrapper"]}`)}>
        <Form>
          {children}
          <Button
            className={styles["submit-button"]}
            onClick={onSubmit}
            disabled={buttonDisabled}
          >
            {ctaCopy ? ctaCopy : 'Submit'}
            </Button>
        </Form>
        {(secondaryCopy && secondaryLink && secondaryLinkCopy) && <div className={classNames(`${styles["register-action-wrapper"]}`)}>
          {secondaryCopy}{" "}
          <Link
            className={classNames(`${styles["register-link"]}`)}
            href={secondaryLink}
          >
            {secondaryLinkCopy}
          </Link>
        </div>}
      </div>
    </div>
  );
};

export default LoginSignupCard;
