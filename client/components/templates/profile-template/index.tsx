import { GenericObjectType } from '@/types/generic.types';
import { baseURL } from '@/utils/constant';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import styles from './ProfileTemplate.module.scss';
import Form from '@/components/organisms/form';
import FieldRow from '@/components/molecules/field-row';
import Button from '@/components/molecules/button';
import StatusMessage from '@/components/molecules/status-message';
import { useAuth } from '@/context/authContext';

interface ProfileTemplateProps {
    id: string;
}

const ProfileTemplate: React.FC<ProfileTemplateProps> = ({ id }) => {
    const [ user, setUser ] = useState<GenericObjectType | null>(null);
    const [ newData, setNewData ] = useState<GenericObjectType | null>(null);
    const [ disableSubmit, setDisableSubmit ] = useState(true);
    const [ successState, setSuccessState ] = useState<string | null>(null);

    const { logout } = useAuth();

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value: inputValue} = e.target;
        const data: GenericObjectType = {...user};
        data[name] = inputValue;        
        setNewData(data)
    }

    const handleSubmit = () => {
        axios.put(`${baseURL}/api/v1/user/update-user/${id}`, newData, { withCredentials: true }).then((response) => {
            setSuccessState(response.data.msg);
            setDisableSubmit(true);

            setUser(newData);
            setTimeout(() => {
                setSuccessState(null)
            }, 3000)
        }).catch((error) => console.error(error))
    }

    const handleDeleteAccount = () => {
        console.log("delete account");
        
        // A popup should appear to confirm the deletion of account
        axios.delete(`${baseURL}/api/v1/user/delete-user/${id}`, { withCredentials: true })
        .then(() => {            
            logout();
        })
        .catch(error => {
            console.error('Error deleting account', error)
        })
    }

    useEffect(() => {
        if(id){
            axios.get(`${baseURL}/api/v1/user/user-profile/${id}`, { withCredentials: true })
            .then(response => {
                setUser(response.data.data);
            })
            .catch(error => {
                console.log('Error', error)
            })
        }
    }, [id])

    useEffect(() => {        
        const handleChanged: boolean | null = (user && newData) && Object.keys(user).some(key => (newData[key].trim() !== user[key] && newData[key].trim() !== ""));

        handleChanged !== null && setDisableSubmit(!handleChanged);
    }, [newData, user])

  return (
    <div className={`content-wrapper`}>
        { successState && <StatusMessage isSuccess className={styles['status-message']}>{successState}</StatusMessage> }
        {user && <div className={styles.wrapper}>
            <h1 className={styles['title']}>Hello {user.firstName}!</h1>

            <Form className={styles.form}>
                <FieldRow type="text" id="firstName" labelCopy="Profile Name" readonly cols="12" value={user.firstName+" "+user.lastName} className={styles['field-row']} />
                <FieldRow type="text" id="role" labelCopy="Role" cols="12" value={user.role} className={styles['field-row']} onChange={onChangeHandler} />
                <FieldRow type="text" id="location" labelCopy="Location" cols="12" value={user.location} className={styles['field-row']} onChange={onChangeHandler} />
                <FieldRow type="email" id="email" labelCopy="Email Address" readonly cols="12" value={user.email} className={`${styles['field-row']} ${styles['is-default']}`} />
                <FieldRow textArea labelCopy='About Me' id="aboutMe" cols='12' textAreaRows={6} className={`${styles['field-row']} ${styles['is-default']}`} placeholder='Write about yourself' onChange={onChangeHandler} value={user.aboutMe} />

                <Button type='submit' onClick={handleSubmit} buttonCopy='Save Changes' disabled={disableSubmit} className={styles['submit-button̉']} />
            </Form>
        </div>}
        <div className={styles['advanced-options-wrapper']}>
            <Button onClick={handleDeleteAccount} buttonCopy='Delete Account' className={styles['delete-account-button̉']} />
        </div>
    </div>
  )
}

export default ProfileTemplate