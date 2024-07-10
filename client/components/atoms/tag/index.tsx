import React from 'react'
import styles from './Tag.module.scss';
import { classNames } from '@/utils/class-names';

interface TagProps {
    copy: string;
    theme?: 'gray';
    className?: string;
}

const Tag: React.FC<TagProps> = ({ copy, theme, className }) => {
  return (
    <div className={classNames(`${styles.wrapper} ${styles['is-'+theme]} ${className}`)}>
        {copy}
    </div>
  )
}

export default Tag