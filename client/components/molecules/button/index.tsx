import { classNames } from '@/utils/class-names';
import React from 'react'
import styles from './Button.module.scss';

interface ButtonDataProps {
    buttonCopy: string;
    disabled?: boolean;
    type?: 'button' | 'submit';
    className?: string;
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const Button: React.FC<ButtonDataProps> = ({ buttonCopy, disabled, type, className, onClick }) => {
  return (
    <button className={classNames(`${styles.wrapper} ${className}`)} disabled={disabled} type={type} onClick={onClick}>
        {buttonCopy}
    </button>
  )
}

export default Button