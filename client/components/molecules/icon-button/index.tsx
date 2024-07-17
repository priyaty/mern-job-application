import React from 'react'
import styles from './IconButton.module.scss';
import SvgIcon from '@/components/atoms/svg-icon';
import { classNames } from '@/utils/class-names';

interface IconButtonProps {
    icon: string;
    handleClick: () => void;
    ariaLabel: string;
    className?: string;
}

const IconButton: React.FC<IconButtonProps> = ({ icon, handleClick, ariaLabel, className }) => {
  return (
    <button className={classNames(`${styles.wrapper} ${className}`)} type="button" aria-label={ariaLabel} onClick={handleClick}>
        <SvgIcon className={styles.icon} name={icon} />
    </button>
  )
}

export default IconButton