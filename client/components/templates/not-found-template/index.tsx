import React from 'react';
import styles from './NotFoundTemplate.module.scss'
import Button from '@/components/molecules/button';

export default function NotFoundTemplate() {
  return (
    <div className='content-wrapper'>
      <div className={styles.wrapper}>
        <h1 className={styles.title}>404</h1>
        <h3 className={styles.description}><b>Oops!</b></h3>
        <h3 className={styles.description}>Page not found</h3>
        <Button href='/' className={styles.cta}>Go to Home page</Button>
      </div>
    </div>
  )
}
