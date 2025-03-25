import React from "react";
import styles from "./ProfileTemplate.module.scss";
import Form from "@/components/organisms/temp-form";
import FieldRow from "@/components/molecules/field-row";
import Button from "@/components/molecules/button";
import StatusMessage from "@/components/molecules/status-message";
import FieldCol from "@/components/molecules/field-col";
import { useProfileTemplate } from "./ProfileTemplate";
import { useModal } from "@/hook/useModal";
import { Modal } from "@/components/organisms/modal";

interface ProfileTemplateProps {
  id: string;
}

const ProfileTemplate: React.FC<ProfileTemplateProps> = ({ id }) => {

    const {
      openModalId,
      handleOpenModal,
      handleCloseModal
    } = useModal();

  const {
    onChangeHandler,
    handleSubmit,
    handleDeleteAccount,
    user,
    disableSubmit,
    successState,
    errorMessage
  } = useProfileTemplate(id);

  return (
    <>
      {openModalId === 'delete-profile-modal' && <Modal message="Are you sure you want to delete your profile?" primaryCtaCopy="Yes, Delete My Profile" primaryCtaHandler={handleDeleteAccount} secondaryCtaCopy="No, Keep My Profile" secondaryCtaHandler={handleCloseModal} handleClose={handleCloseModal} />}
      <div className={`content-wrapper`}>
        {(successState.length > 0 || errorMessage.length > 0) && (
          <StatusMessage isSuccess={successState.length > 0} isError={errorMessage.length > 0} className={styles["status-message"]}>
            {successState.length > 0 && successState}
            {errorMessage.length > 0 && errorMessage}
          </StatusMessage>
        )}
        {user && (
          <div className={styles.wrapper}>
            <h1 className={styles["title"]}>Hello {user.firstName}!</h1>

            <Form className={styles.form}>
            <FieldCol cols="12" className={styles["field-row"]}>
              <FieldRow
              type="text"
              id="firstName"
              labelCopy="Profile Name"
              readonly
              value={user.firstName + " " + user.lastName}
              />
            </FieldCol>

            <FieldCol cols="12" className={styles["field-row"]}>
              <FieldRow
              type="text"
              id="role"
              labelCopy="Role"
              value={user.role}
              onChange={onChangeHandler}
              />
            </FieldCol>

            <FieldCol cols="12" className={styles["field-row"]}>
              <FieldRow
                type="text"
                id="location"
                labelCopy="Location"
                value={user.location}
                onChange={onChangeHandler}
              />
            </FieldCol>

            <FieldCol cols="12" className={`${styles["field-row"]} ${styles["is-default"]}`}>
              <FieldRow
                type="email"
                id="email"
                labelCopy="Email Address"
                readonly
                value={user.email}
                className={`${styles["field-row"]} ${styles["is-default"]}`}
              />
            </FieldCol>

            <FieldCol cols="12" className={`${styles["field-row"]} ${styles["is-default"]}`}>
              <FieldRow
                textArea
                labelCopy="About Me"
                id="aboutMe"
                textAreaRows={6}
                placeholder="Write about yourself"
                onChange={onChangeHandler}
                value={user.aboutMe}
              />
            </FieldCol>

              <Button
                type="submit"
                onClick={handleSubmit}
                disabled={disableSubmit}
                className={styles["submit-button̉"]}
              >
                Save Changes
                </Button>
            </Form>
          </div>
        )}
        <Button
            href="/change-password"
            className={styles["change-password-button̉"]}
          >
            Change Password
            </Button>
        <div className={styles["advanced-options-wrapper"]}>
          <Button
            onClick={() => handleOpenModal('delete-profile-modal')}
            className={styles["delete-account-button̉"]}
          >
            Delete Account
            </Button>
        </div>
      </div>
    </>
  );
};

export default ProfileTemplate;
