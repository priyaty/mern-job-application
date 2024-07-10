import React from 'react'
import styles from './JobListingTemplate.module.scss';
import { JobCardMockData } from '@/components/organisms/job-card/JobCard.mock';
import JobCard from '@/components/organisms/job-card';

const JobListingTemplate = () => {
  return (
    <div>
      {
        JobCardMockData.map((item) => {
          return <JobCard key={item.id} {...item} />
        })
      }
    </div>
  )
}

export default JobListingTemplate