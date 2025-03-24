import { classNames } from '@/utils/class-names';
import React from 'react'
import styles from './Button.module.scss';
import Link from 'next/link';

interface ButtonDataProps {
    href?: string;
    // buttonCopy: string;
    disabled?: boolean;
    type?: 'button' | 'submit';
    className?: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    shape?: 'rounded';
    theme?: 'bordered';
    children: React.ReactNode;
    ariaLabel?: string;
}

const Button: React.FC<ButtonDataProps> = ({ children, disabled, type, className, onClick, href, shape, theme, ariaLabel }) => {
  return (
    <>
      {href && <Link href={href} className={classNames(`${styles.wrapper} ${styles['is-'+shape]} ${styles['is-'+theme]} ${className}`)} aria-label={ariaLabel}>{children}</Link>}
      {(!href && onClick) && <button className={classNames(`${styles.wrapper} ${styles['is-'+shape]} ${styles['is-'+theme]} ${className}`)} disabled={disabled} type={type ? type : "button"} onClick={onClick} aria-label={ariaLabel}>
        {children}
    </button>}
    </>
  )
}

export default React.memo(Button);