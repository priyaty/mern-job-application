import React from 'react'
import styles from './JobCard.module.scss';
import { classNames } from '@/utils/class-names';
import CompanyLogo from '@/components/molecules/company-logo';
import Link from 'next/link';
import Button from '@/components/molecules/button';
import Tag from '@/components/atoms/tag';
import SvgIcon from '@/components/atoms/svg-icon';

export interface JobCardDataProps {
    id: string;
    companyLogo: string;
    companyName: string;
    role: string;
    datePosted: string;
    location: string;
    locationType: 'hybrid' | 'on-site' | 'remote';
    jobType: 'part-time' | 'full-time';
    topSkills: [string, string?, string?, string?, string?];
    seniorityLevel?: 'senior' | 'junior' | 'lead' | 'middle';
    salary: string;
}

interface JobCardProps extends JobCardDataProps {
    className?: string;
}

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

const JobCard: React.FC<JobCardProps> = ({ id, companyName, companyLogo, role, datePosted, location, locationType, jobType, topSkills, seniorityLevel, salary, className }) => {
  return (
    <div className={classNames(`${styles.wrapper} ${className}`)}>
        <div className={classNames(`${styles.header}`)}>
            <CompanyLogo src={`/company-logos/${companyLogo}.svg`} alt={companyName} height={40} width={40} />
            <div className={styles['date-posted']}>{datePosted}</div>
        </div>
        <div className={classNames(`${styles['company-name']}`)}>{companyName}</div>
        <h3 className={classNames(`h3 ${styles.role}`)}>{role}</h3>
        <div className={styles.tags}>
            <Tag theme='gray' copy={jobTagsCopy[jobType]} />
            <Tag theme='gray' copy={jobTagsCopy[locationType]} />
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
            <div className={styles.location}>
                <SvgIcon className={styles['pin-icon']} name='map-pin' />
                {location}
            </div>
            <div className={styles.salary}>{salary}</div>
            <Button shape='rounded' className={styles['details-link']} href={'/job-details/'+id} buttonCopy='Details' />
        </div>
    </div>
  )
}

export default JobCard;