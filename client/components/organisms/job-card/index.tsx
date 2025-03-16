import React from 'react'
import styles from './JobCard.module.scss';
import { classNames } from '@/utils/class-names';
// import CompanyLogo from '@/components/molecules/company-logo';
import Button from '@/components/molecules/button';
import Tag from '@/components/atoms/tag';
import SvgIcon from '@/components/atoms/svg-icon';
import CardLoader from '../card-loader';
import { JobCardProps } from './JobCard.types';
import { useJobCard } from './JobCard';
import { employementType, jobLocationType, jobSeniorityLevel } from '@/components/templates/job-listing-tempate/JobListingTemplate.data';
import { useAuth } from '@/context/authContext';

const JobCard: React.FC<JobCardProps> = ({ className, data, index, handleJobApply }) => {

    const { _id, companyName, role, datePosted, location, locationType, employmentType, topSkills, seniorityLevel, salary } = data;

    const { loaded, showCard } = useJobCard(index ? index : null);

    const { user } = useAuth();

    // const handleJobApply = () => {
    //     alert('Thank you for applying for the job')
    // }

  return (
    <>
        {!loaded && <CardLoader />}
        {loaded && <div className={classNames(`${styles.wrapper} ${!showCard ? styles['is-hidden'] : ""} ${className}`)}>
            <div className={classNames(`${styles.header}`)}>
                {/* <CompanyLogo src={`/company-logos/${companyLogo}.svg`} alt={companyName} height={40} width={40} className={styles.logo} /> */}
                <div className={styles['date-posted']}>{datePosted}</div>
            </div>
            <div className={classNames(`${styles['company-name']}`)}>{companyName}</div>
            <h3 className={classNames(`h3 ${styles.role}`)}>{role}</h3>
            <div className={styles.location}>
                <SvgIcon className={styles['pin-icon']} name='map-pin' />
                {location}
            </div>
            <div className={styles.tags}>
                <Tag theme='gray' copy={jobLocationType[locationType]} />
                <Tag theme='gray' copy={employementType[employmentType]} />
                {seniorityLevel && <Tag theme='gray' copy={jobSeniorityLevel[seniorityLevel]} />}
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

                {user === null && <Button shape='rounded' className={styles['details-link']} href={'/login'} buttonCopy='Apply' />}
                
                {<Button shape='rounded' className={styles['details-link']} href={'/job-details/'+_id} buttonCopy='Edit' />}
                {/* {user?.userType === "admin" && <Button shape='rounded' className={styles['details-link']} href={'/job-details/'+_id} buttonCopy='Edit' />} */}
                
                {user?.userType === "user" && <Button shape='rounded' className={styles['details-link']} onClick={handleJobApply} buttonCopy='Apply' />}

            </div>
        </div>}
    </>
  )
}

export default JobCard;