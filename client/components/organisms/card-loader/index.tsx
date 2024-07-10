import React from 'react'
import styles from './CardLoader.module.scss';
import { classNames } from '@/utils/class-names';

interface CardLoaderProps {
    className?: string;
}

const CardLoader: React.FC<CardLoaderProps> = ({ className }) => {
  return (
    <div className={classNames(`${styles.wrapper} ${className}`)}>
        <div className={styles.effect}></div>
        <div className={classNames(`${styles.header}`)}>
            <div className={styles.logo}></div>
            <div className={styles['date-posted']}></div>
        </div>
        <div className={classNames(`${styles['company-name']}`)}></div>
        <h3 className={styles.role}></h3>
        <div className={styles.location}></div>
        <div className={styles.tags}></div>
        <div className={styles.skills}></div>
        <div className={classNames(`${styles.footer}`)}>
            <div className={styles.salary}></div>
            <div className={styles.cta}></div>
        </div>
    </div>
  )
}

export default CardLoader