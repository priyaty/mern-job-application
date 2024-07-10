// import { PasswordIcon } from '@/icons/password';
import React from 'react';
import styles from './SvgIcon.module.scss';
// import { PasswordHiddenIcon } from '@/icons/password-hidden';
import dynamic from 'next/dynamic';
import { classNames } from '@/utils/class-names';


interface SvgIconProps {
    className?: string;
    name: string;
}

export interface SvgIconOnlyProps extends Omit<SvgIconProps, 'name'>{}

const SvgIcon: React.FC<SvgIconProps> = ({ name, className }) => {

    const Icon = dynamic(() => import(`@/assets/icons/${name}`), {
        loading: () => <span className={styles['icon-loader']}></span>,
        ssr: false, // Disable server-side rendering for dynamic import
      });

  return (
    <div className={classNames(`${styles.wrapper} ${className}`)}>
        <Icon />
    </div>
  )
}

export default SvgIcon