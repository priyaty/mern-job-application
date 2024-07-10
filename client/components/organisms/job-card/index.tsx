import React from 'react'
import styles from './JobCard.module.scss';
import { classNames } from '@/utils/class-names';
import CompanyLogo from '@/components/molecules/company-logo';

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

const JobCard: React.FC<JobCardProps> = ({ id, companyName, companyLogo, role, datePosted, location, locationType, jobType, topSkills, seniorityLevel, salary, className }) => {
  return (
    <div className={classNames(`${styles.wrapper} ${className}`)}>
        <div className={classNames(`${styles.header}`)}>
            <CompanyLogo src={`/company-logos/${companyLogo}.svg`} alt={companyName} height={40} width={40} />
            <div>{datePosted}</div>
        </div>
        <div>{companyName}</div>
        <div>{role}</div>
        <div>
            <div>{jobType}</div>
            <div>{locationType}</div>
        </div>
        <div>
            {topSkills.map((item) => <span key={item}>{item}</span> )}
        </div>
        <div>
            <div>{location}</div>
            <div>{salary}</div>
        </div>
    </div>
  )
}

export default JobCard;