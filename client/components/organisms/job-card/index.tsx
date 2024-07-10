import React from 'react'
import styles from './JobCard.module.scss';
import { classNames } from '@/utils/class-names';
import CompanyLogo from '@/components/molecules/company-logo';
import Button from '@/components/molecules/button';
import Tag from '@/components/atoms/tag';
import SvgIcon from '@/components/atoms/svg-icon';
import CardLoader from '../card-loader';
import { JobCardProps } from './JobCard.types';
import { useJobCard } from './JobCard';

const jobTagsCopy = {
    'hybrid': 'Hybrid',
    'on-site': 'On Site',
    'remote': 'Remote',
    'part-time': 'Part Time',
    'full-time': 'Full Time',
    'senior': 'Senior',
    'junior': 'Junior',
    'middle': 'Middle',
    'lead': 'Lead'
}

const JobCard: React.FC<JobCardProps> = ({ className, data, index }) => {

    const { id, companyName, companyLogo, role, datePosted, location, locationType, jobType, topSkills, seniorityLevel, salary } = data;

    const { loaded, showCard } = useJobCard(data, index ? index : null);

  return (
    <>
        {!loaded && <CardLoader />}
        {loaded && <div className={classNames(`${styles.wrapper} ${!showCard ? styles['is-hidden'] : ""} ${className}`)}>
            <div className={classNames(`${styles.header}`)}>
                <CompanyLogo src={`/company-logos/${companyLogo}.svg`} alt={companyName} height={40} width={40} className={styles.logo} />
                <div className={styles['date-posted']}>{datePosted}</div>
            </div>
            <div className={classNames(`${styles['company-name']}`)}>{companyName}</div>
            <h3 className={classNames(`h3 ${styles.role}`)}>{role}</h3>
            <div className={styles.location}>
                <SvgIcon className={styles['pin-icon']} name='map-pin' />
                {location}
            </div>
            <div className={styles.tags}>
                <Tag theme='gray' copy={jobTagsCopy[locationType]} />
                <Tag theme='gray' copy={jobTagsCopy[jobType]} />
                {seniorityLevel && <Tag theme='gray' copy={jobTagsCopy[seniorityLevel]} />}
            </div>
            <div className={styles.skills}>
                {topSkills.map((item) => {
                    if(item){
                        return <Tag key={item} copy={item} />
                    }
                })}
            </div>
            <div className={classNames(`${styles.footer}`)}>
                <div className={styles.salary}>{salary}</div>
                <Button shape='rounded' className={styles['details-link']} href={'/job-details/'+id} buttonCopy='Details' />
            </div>
        </div>}
    </>
  )
}

export default JobCard;