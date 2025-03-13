import React, { ReactNode, useEffect, useState } from 'react'
import styles from './PageTransition.module.scss';
import { classNames } from '@/utils/class-names';

interface PageTransitionProps {
    children: ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {

  const [ isHidden, setIsHidden ] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHidden(false);
    }, 1)

    return () => clearTimeout(timer);

  }, [])

  return (
    <div className={classNames(`${styles.wrapper} ${isHidden && styles['is-hidden']}`)}>
        {children}
    </div>
  )
}
