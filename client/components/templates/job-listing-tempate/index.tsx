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
    fetchData('/api/jobs-mock').then(data => {
      setData(data);
    }).catch(error => {
      // TODO: if an error is thrown, do something. or show an error message
    }).finally(() => {
      setIsLoading(false)
    })
  }, [])

  return (
    <div className={styles.wrapper}>
      <ul className={styles.list}>
      {
        !isLoading && data.map((item, index) => {
          console.log(index);
          
          return <li key={item.id} className={styles['list-item']}>
            <JobCard className={styles['card']} data={item} index={index + 1} />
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