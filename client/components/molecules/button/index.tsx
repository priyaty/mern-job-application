import { classNames } from '@/utils/class-names';
import React from 'react'
import styles from './Button.module.scss';
import Link from 'next/link';

interface ButtonDataProps {
    href?: string;
    buttonCopy: string;
    disabled?: boolean;
    type?: 'button' | 'submit';
    className?: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    shape?: 'rounded';
    theme?: 'bordered'
}

const Button: React.FC<ButtonDataProps> = ({ buttonCopy, disabled, type, className, onClick, href, shape, theme }) => {
  return (
    <>
      {href && <Link href={href} className={classNames(`${styles.wrapper} ${styles['is-'+shape]} ${styles['is-'+theme]} ${className}`)} >{buttonCopy}</Link>}
      {(!href && onClick) && <button className={classNames(`${styles.wrapper} ${styles['is-'+shape]} ${styles['is-'+theme]} ${className}`)} disabled={disabled} type={type ? type : "button"} onClick={onClick}>
        {buttonCopy}
    </button>}
    </>
  )
}

export default React.memo(Button);