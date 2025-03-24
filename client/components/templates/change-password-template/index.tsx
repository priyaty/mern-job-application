import FieldCol from '@/components/molecules/field-col'
import FieldRow from '@/components/molecules/field-row'
import StatusMessage from '@/components/molecules/status-message';
import LoginSignupCard from '@/components/organisms/login-signup-card'
import { Modal } from '@/components/organisms/modal';
import { GenericObjectType } from '@/types/generic.types';
import React from 'react';
import styles from './ChangePasswordTemplate.module.scss';
import { useChangePasswordTemplate } from './ChangePasswordTemplate';

interface ChangePasswordTemplateProps {
  handleSubmit: (data: GenericObjectType) => void;
  response: any;
}

export interface ChangePassowrdFormDataProps {
    [key: string]: string | null
}

export const ChangePasswordTemplate: React.FC<ChangePasswordTemplateProps> = ({ handleSubmit, response }) => {

    const {
        openModalId,
        successMessage,
        errorMessage,
        fieldErrors,
        formData,
        closeModal,
        handleFormSubmit,
        onChangeHandler,
        infoMessage
    } = useChangePasswordTemplate(response, handleSubmit)

  return (
    <>
        {openModalId === 'password-update-modal' && <Modal message={successMessage ? 'Your password changed successfully' : 'Password update failed'} primaryCtaCopy="Okay" primaryCtaHandler={closeModal} handleClose={closeModal} />}

        <div className={styles.wrapper}>
            <div className={`content-wrapper`}>
                {(errorMessage || infoMessage) && (
                <StatusMessage
                    isError={errorMessage}
                    isSuccess={infoMessage}
                    className={styles["status-message"]}
                >
                    {errorMessage || infoMessage}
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
        </div>
    </>
  )
}
