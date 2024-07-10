import React from 'react'
import JobCard from '@/components/organisms/job-card';
import styles from './JobListingTemplate.module.scss';
import CardLoader from '@/components/organisms/card-loader';
import { useJobListingTemplate } from './JobListingTemplate';

const JobListingTemplate = () => {
  const cardLoaders: number = 3;
  const loaderArray =  new Array(cardLoaders).fill(0);

  const { data, isLoading } = useJobListingTemplate();

  return (
    <div className={styles.wrapper}>
      <ul className={styles.list}>
      {
        !isLoading && data.map((item, index) => (
          <li key={item.id} className={styles['list-item']}>
            <JobCard className={styles['card']} data={item} index={index + 1} />
          </li>
        ))
      }
      {
        isLoading && loaderArray.map((_, index) => (
          <li className={styles['list-item']} key={index}>
            <CardLoader className={styles['card-loader']} />
          </li>
        ))
      }
      </ul>
    </div>
  )
}

export default JobListingTemplate