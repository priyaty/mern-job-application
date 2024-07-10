import React from 'react'
import Visual, { VisualProps } from '../visual';
import styles from './CompanyLogo.module.scss';
import { classNames } from '@/utils/class-names';

interface CompanyLogoProps extends VisualProps {
    className?: string;
}

const CompanyLogo: React.FC<CompanyLogoProps> = ({ className, ...props }) => {
  return (
    <div className={classNames(`${styles.wrapper} ${className}`)}>
        <Visual {...props} />
    </div>
  )
}

export default CompanyLogo