import React from 'react'
import styles from './FieldCol.module.scss';
import { classNames } from '@/utils/class-names';

interface FieldColProps {
    className?: string;
    cols: "3" | "6" | "12";
    children: React.ReactNode;
}

const FieldCol: React.FC<FieldColProps> = ({ className, cols, children }) => {
  return (
    <div className={classNames(`${styles.wrapper} ${styles["col-" + cols]} ${className}`)}>
        {children}
    </div>
  )
}

export default React.memo(FieldCol);