import React from 'react'
import { JobCardMockData } from '@/components/organisms/job-card/JobCard.mock';
import JobCard from '@/components/organisms/job-card';
import styles from './JobListingTemplate.module.scss';
import CardLoader from '@/components/organisms/card-loader';

const JobListingTemplate = () => {
  return (
    <div className={styles.wrapper}>
      <ul className={styles.list}>
      {
        JobCardMockData.map((item) => {
          return <li key={item.id} className={styles['list-item']}>
            <JobCard className={styles['card']} data={item} />
          </li>
        })
      }
      <li className={styles['list-item']}>
        <CardLoader className={styles['card-loader']} />
      </li>
      </ul>
    </div>
  )
}

export default JobListingTemplate