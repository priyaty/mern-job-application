import React, { useEffect, useState } from 'react'
import JobCard, { JobCardDataProps } from '@/components/organisms/job-card';
import styles from './JobListingTemplate.module.scss';
import { fetchData } from '@/utils/fetch-data';
import CardLoader from '@/components/organisms/card-loader';

const JobListingTemplate = () => {
  const [ data, setData ] = useState<JobCardDataProps[]>([]);
  const [ isLoading, setIsLoading ] = useState<boolean>(true);
  const cardLoaders: number = 3;
  const loaderArray =  new Array(cardLoaders).fill(0);

  useEffect(() => {
    fetchData('/api/jobs-mock?limit=2').then(data => {
      console.log('fetched data', data);
      setData(data);
    }).catch(error => {
    }).finally(() => {
      setIsLoading(false)
    })
  }, [])

  return (
    <div className={styles.wrapper}>
      <ul className={styles.list}>
      {
        !isLoading && data.map((item) => {
          return <li key={item.id} className={styles['list-item']}>
            <JobCard className={styles['card']} data={item} />
          </li>
        })
      }
      {
        isLoading && loaderArray.map((_, index) => {
          return <li className={styles['list-item']} key={index}>
          <CardLoader className={styles['card-loader']} />
        </li>
        })
      }
      </ul>
    </div>
  )
}

export default JobListingTemplate