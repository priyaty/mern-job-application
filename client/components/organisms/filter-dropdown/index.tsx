import { classNames } from '@/utils/class-names';
import React from 'react'
import styles from './FilterDropdown.module.scss';

interface FilterDropdownProps {
    className?: string;
    data: {
        [key: string]: string;
    }
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({ className }) => {
  return (
    <div className={classNames(`${styles.wrapper} ${className}`)}>
        
    </div>
  )
}

export default FilterDropdown