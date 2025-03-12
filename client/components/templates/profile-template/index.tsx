import { GenericObjectType } from '@/types/generic.types';
import { baseURL } from '@/utils/constant';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import styles from './ProfileTemplate.module.scss';
import Form from '@/components/organisms/form';
import FieldRow from '@/components/molecules/field-row';

interface ProfileTemplateProps {
    id: string;
}

const ProfileTemplate: React.FC<ProfileTemplateProps> = ({ id }) => {
    const [ user, setUser ] = useState<GenericObjectType | null>(null);

    useEffect(() => {
        if(id){
          axios.get(`${baseURL}/api/v1/user/user-profile/${id}`, { withCredentials: true })
          .then(response => {
            console.log('success', response);
            
            setUser(response.data.data)
          })
          .catch(error => {
            console.log('Error', error)
          })
        }
      }, [id])

  return (
    <div className={styles.wrapper}>
        {user && <>
            <h1 className={styles['title']}>Hello {user.firstName}</h1>

            <Form className={styles.form}>
                <FieldRow type="text" id="firstName" labelCopy="Profile Name" readonly cols="12" value={user.firstName+" "+user.lastName} className={styles['field-row']} />
            </Form>
        </>}
    </div>
  )
}

export default ProfileTemplate