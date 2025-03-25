import { classNames } from '@/utils/class-names';
import React, { ReactNode } from 'react'
import styles from './Form.module.scss';

interface FormProps {
    children: ReactNode;
    className?: string;
}

const Form: React.FC<FormProps> = ({ children, className }) => {
  return (
    <div className={classNames(`${styles.wrapper} ${className}`)}>
        {children}
    </div>
  )
}

export default Form;