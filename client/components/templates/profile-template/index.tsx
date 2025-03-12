import { GenericObjectType } from '@/types/generic.types';
import { baseURL } from '@/utils/constant';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import styles from './ProfileTemplate.module.scss';
import Form from '@/components/organisms/form';
import FieldRow from '@/components/molecules/field-row';
import Button from '@/components/molecules/button';

interface ProfileTemplateProps {
    id: string;
}

const ProfileTemplate: React.FC<ProfileTemplateProps> = ({ id }) => {
    const [ user, setUser ] = useState<GenericObjectType | null>(null);
    const [ newData, setNewData ] = useState<GenericObjectType | null>(null);
    const [ disableSubmit, setDisableSubmit ] = useState(true);

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value: inputValue} = e.target;
        const data: GenericObjectType = {...newData};
        data[name] = inputValue;
        setNewData(data)
    }

    const handleSubmit = () => {}

    useEffect(() => {
        if(id){
            axios.get(`${baseURL}/api/v1/user/user-profile/${id}`, { withCredentials: true })
            .then(response => {
                // console.log('success', response);
                setUser(response.data.data)
            })
            .catch(error => {
                console.log('Error', error)
            })
        }
    }, [id])

    useEffect(() => {        
        if(newData !== null){
            let disableSubmitButton: boolean = false;
            for(let key in user){
                if(newData[key]){                    
                    if(newData[key] === user[key]){
                        disableSubmitButton = disableSubmitButton || true;
                        console.log("%cdisable button", "color: red", key, disableSubmitButton);
                    }else {
                        disableSubmitButton = disableSubmitButton && false;
                        console.log("%cenable button", "color:green", key, disableSubmitButton);
                    }
                }else {
                    disableSubmitButton = disableSubmitButton || true
                }
            }

            setDisableSubmit(disableSubmitButton);
            // console.log("disableSubmitButton", disableSubmitButton);
        }
    }, [newData, user])

  return (
    <div className={`content-wrapper`}>
        {user && <div className={styles.wrapper}>
            <h1 className={styles['title']}>Hello {user.firstName}!</h1>

            <Form className={styles.form}>
                <FieldRow type="text" id="firstName" labelCopy="Profile Name" readonly cols="12" value={user.firstName+" "+user.lastName} className={styles['field-row']} />
                <FieldRow type="text" id="role" labelCopy="Role" cols="12" value={user.role} className={styles['field-row']} onChange={onChangeHandler} />
                <FieldRow type="text" id="location" labelCopy="Location" cols="12" value={user.location} className={styles['field-row']} onChange={onChangeHandler} />
                <FieldRow type="email" id="email" labelCopy="Email Address" readonly cols="12" value={user.email} className={`${styles['field-row']} ${styles['is-default']}`} />
                <FieldRow textArea labelCopy='About Me' id="about-me" cols='12' textAreaRows={6} className={`${styles['field-row']} ${styles['is-default']}`} placeholder='Write about yourself' onChange={onChangeHandler} />

                <Button type='submit' onClick={handleSubmit} buttonCopy='Save Changes' disabled={disableSubmit} className={styles['submit-button̉']} />
            </Form>
        </div>}
    </div>
  )
}

export default ProfileTemplate