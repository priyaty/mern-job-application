import React from 'react'
import { JobCardMockData } from '@/components/organisms/job-card/JobCard.mock';
import JobCard from '@/components/organisms/job-card';
import styles from './JobListingTemplate.module.scss';

const JobListingTemplate = () => {
  return (
    <div className={styles.wrapper}>
      <ul className={styles.list}>
      {
        JobCardMockData.map((item) => {
          return <li key={item.id} className={styles['list-item']}>
            <JobCard className={styles['card']} {...item} />
          </li>
        })
      }
      </ul>
    </div>
  )
}

export default JobListingTemplate