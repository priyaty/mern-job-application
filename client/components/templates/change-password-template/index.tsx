import FieldCol from '@/components/molecules/field-col'
import FieldRow from '@/components/molecules/field-row'
import StatusMessage from '@/components/molecules/status-message';
import LoginSignupCard from '@/components/organisms/login-signup-card'
import { Modal } from '@/components/organisms/modal';
import { useModal } from '@/hook/useModal';
import { GenericObjectType } from '@/types/generic.types';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useState } from 'react';
import styles from './ChangePasswordTemplate.module.scss';

interface ChangePasswordTemplateProps {
  handleSubmit: (data: GenericObjectType) => void;
  response: any;
}

interface ChangePassowrdFormDataProps {
    [key: string]: string | null
}

export const ChangePasswordTemplate: React.FC<ChangePasswordTemplateProps> = ({ handleSubmit, response }) => {

    const router = useRouter();

    const { successMessage, errorMessage } = response;

    const [ formData, setFormData ] = useState<GenericObjectType>({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [ fieldErrors, setFieldErrors ] = useState<ChangePassowrdFormDataProps>({
        currentPassword: null,
        newPassword: null,
        confirmPassword: null
    })

    const {
        openModalId,
        handleOpenModal,
        handleCloseModal
    } = useModal();

    const handleFormSubmit = useCallback(() => {

    if(formData['currentPassword'].length === 0 || formData['newPassword'].length === 0){
        setFieldErrors(prevErrors => ({
            ...prevErrors,
            currentPassword: formData['currentPassword'].length === 0 ? 'Please enter your current password' : null,
            newPassword: formData['newPassword'].length === 0 ? 'Please enter your new password' : null
        }))
    }else {
        if(formData['currentPassword'] === formData['newPassword']){
            setFieldErrors(prevData => ({...prevData, 'newPassword': 'New password cannot be the same as old password.'}));
        }else {
            let isError: boolean = false;
            let fieldErrorsArr: ChangePassowrdFormDataProps = {...fieldErrors}

            for(const key in formData){
                if(key === 'newPassword') {
                    if(formData['newPassword'].length < 8) {
                        fieldErrorsArr['newPassword'] = 'Please enter at least 8 characters.';
                        isError = isError || true;
                    }else {
                        fieldErrorsArr['newPassword'] = null;
                        isError = isError || false;
                    }
                }else if(key === 'confirmPassword') {
                    if(formData['confirmPassword'].length === 0) {
                        fieldErrorsArr['confirmPassword'] = 'Please enter new password again.';
                        isError = isError || true;
                    }else if(formData['confirmPassword'].length !== formData['newPassword']!.length) {
                        fieldErrorsArr['confirmPassword'] = 'Password does not match.';
                        isError = isError || true;
                    }else {
                        fieldErrorsArr['confirmPassword'] = null;
                        isError = isError || false;
                    }
                }else {
                    if(formData['currentPassword'].length < 1) {
                        fieldErrorsArr['currentPassword'] = 'Please enter your current password.';
                        isError = isError || true;
                    }else {
                        fieldErrorsArr['currentPassword'] = null;
                        isError = isError || false;
                    }
                }
            }

            setFieldErrors(fieldErrorsArr);
    
            if(!isError) {
                handleSubmit(formData)
            }
        }
    }

    }, [formData])

    const onChangeHandler = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prevData => ({...prevData, [e.target.name]: e.target.value}));

        if(e.target.name === 'newPassword') {
            if(e.target.value.length < 8) {
                setFieldErrors(prevErrors => ({...prevErrors, newPassword: 'Please enter at least 8 characters'}))
            }else {
                setFieldErrors(prevErrors => ({...prevErrors, newPassword: null}))
            }
        }else if(e.target.name === 'confirmPassword') {
            if(e.target.value.length > 0){
                if(e.target.value !== formData['newPassword']) {
                    setFieldErrors(prevErrors => ({...prevErrors, confirmPassword: 'Password does not match'}))
                }else {
                    setFieldErrors(prevErrors => ({...prevErrors, confirmPassword: null}))
                }
            }else {
                setFieldErrors(prevErrors => ({...prevErrors, confirmPassword: null}))
            }
        }
    }, [formData]);

    const closeModal = () => {
        handleCloseModal();
        router.push('/job-listing');
    }

    useEffect(() => {
        if(successMessage){
            handleOpenModal('password-update-modal');
        }
    }, [successMessage])

  return (
    <>
        {openModalId === 'password-update-modal' && <Modal message={successMessage ? 'Your password changed successfully' : 'Password update dailed'} primaryCtaCopy="Okay" primaryCtaHandler={closeModal} handleClose={closeModal} />}
        <div className={`content-wrapper`}>
            {errorMessage && (
            <StatusMessage
                isError={errorMessage}
                className={styles["status-message"]}
            >
                {errorMessage}
            </StatusMessage>
            )}
            <LoginSignupCard
                title="Change Password"
                onSubmit={handleFormSubmit}
            >
                <FieldCol cols="12">
                <FieldRow
                    type="password"
                    placeholder="Enter your Current Password"
                    id="currentPassword"
                    labelCopy="Current Password"
                    onChange={onChangeHandler}
                    errorCopy={fieldErrors['currentPassword'] !== null ? fieldErrors['currentPassword'] : ''}
                    showError={fieldErrors['currentPassword'] !== null}
                />
                </FieldCol>

                <FieldCol cols="12">
                <FieldRow
                    type="password"
                    placeholder="Enter your New Password"
                    id="newPassword"
                    labelCopy="New Password"
                    onChange={onChangeHandler}
                    errorCopy={fieldErrors['newPassword'] !== null ? fieldErrors['newPassword'] : ''}
                    showError={fieldErrors['newPassword'] !== null}
                />
                </FieldCol>
                
                <FieldCol cols="12">
                <FieldRow
                    type="password"
                    placeholder="Confirm Password"
                    id="confirmPassword"
                    labelCopy="Confirm New Password"
                    onChange={onChangeHandler}
                    isDisabled={!formData['newPassword'] }
                    errorCopy={fieldErrors['confirmPassword'] !== null ? fieldErrors['confirmPassword'] : ''}
                    showError={(fieldErrors['confirmPassword'] !== null)}
                />
                </FieldCol>
            </LoginSignupCard>
            </div>
    </>
  )
}
