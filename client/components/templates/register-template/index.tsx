import FieldRow from "@/components/molecules/field-row";
import LoginSignupCard from "@/components/organisms/login-signup-card";
import React from "react";
import styles from "./RegisterTemplate.module.scss";
import { useRegisterTemplate } from "./RegisterTemplate";
import { RegisterTemplateProps } from "./RegisterTemplate.types";
import StatusMessage from "@/components/molecules/status-message";
import FieldCol from "@/components/molecules/field-col";
import { useModal } from "@/hook/useModal";
import { Modal } from "@/components/organisms/modal";

const RegisterTemplate: React.FC<RegisterTemplateProps> = ({
  handleSubmit,
  response,
  registrationStatus
}) => {
  const {
    openModalId,
    handleOpenModal,
    handleCloseModal
  } = useModal();
  
  const {
    handleFormSubmit,
    onChangeHandler,
    showErrorStatus,
    registerData,
    resetFields,
    confirmPassword,
    errors,
    validFields,
    handleRedirectToLoginPage
  } = useRegisterTemplate(handleSubmit, registrationStatus, handleOpenModal, response);

  const { status, message } = response;

  return (
    <>
    {openModalId === 'success-user-registered-modal' && <Modal message="Thank you for registering." primaryCtaCopy="Okay" primaryCtaHandler={handleRedirectToLoginPage} handleClose={handleCloseModal} />}

    <div className={styles.wrapper}>
      <div className={`content-wrapper`}>
        {status && (
          <StatusMessage isSuccess={status === 200} isError={errors} className={styles["status-message-wrapper"]}>
            <>
              {message && message}
              {errors && !message && "Validation Error. Please check the fields."}
            </>
          </StatusMessage>
        )}
        <LoginSignupCard
          title="Welcome to Jobsy"
          secondaryCopy="Already a member?"
          secondaryLinkCopy="Login Now"
          secondaryLink="/login"
          onSubmit={handleFormSubmit}
          ctaCopy="Register"
        >
          <FieldCol cols="6">
            <FieldRow
              type="text"
              placeholder="sam"
              id="firstName"
              labelCopy="First Name"
              onChange={onChangeHandler}
              errorCopy={(errors && errors['firstName']) ? errors['firstName'] : (validFields['firstName'] && validFields['firstName'])}
              showError={(errors && errors['firstName']) || (validFields['firstName'] && showErrorStatus)}
              clearField={(errors && errors['firstName']) || validFields['firstName'] || resetFields}
            />
          </FieldCol>

          <FieldCol cols="6">
            <FieldRow
              type="text"
              placeholder="robin"
              id="lastName"
              labelCopy="Last Name"
              onChange={onChangeHandler}
              errorCopy={(errors && errors['lastName']) ? errors['lastName'] : (validFields['lastName'] && validFields['lastName'])}
              showError={(errors && errors['lastName']) || (validFields['lastName']  && showErrorStatus)}
              clearField={(errors && errors['lastName']) || validFields['lastName']  || resetFields}
            />
          </FieldCol>

          <FieldCol cols="12">
            <FieldRow
              type="text"
              placeholder="Frontend Developer"
              id="role"
              labelCopy="Role"
              onChange={onChangeHandler}
              errorCopy={(errors && errors['role']) ? errors['role'] : (validFields['role'] && validFields['role'])}
              showError={(errors && errors['role']) || (validFields['role'] && showErrorStatus)}
              clearField={(errors && errors['role']) || validFields["role"] || resetFields}
            />
          </FieldCol>

          <FieldCol cols="12">
            <FieldRow
              type="text"
              placeholder="India"
              id="location"
              labelCopy="Location"
              onChange={onChangeHandler}
              errorCopy={(errors && errors['location']) ? errors['location'] : (validFields['location'] && validFields['location'])}
              showError={(validFields['location'] && showErrorStatus) || (errors && errors['location'])}
              clearField={(errors && errors['location']) || validFields['location'] || resetFields}
            />
          </FieldCol>

          <FieldCol cols="12">
            <FieldRow
              type="email"
              placeholder="sam@gmail.com"
              id="email"
              labelCopy="Email Address"
              onChange={onChangeHandler}
              errorCopy={(errors && errors['email']) ? errors['email'] : (validFields["email"] && validFields["email"])}
              showError={(validFields['email'] && showErrorStatus) || (errors && errors['email'])}
              clearField={(errors && errors['email']) || validFields['email'] || resetFields}
            />
          </FieldCol>

          <FieldCol cols="12">
            <FieldRow
              type="password"
              placeholder="Password"
              id="password"
              labelCopy="New Password"
              onChange={onChangeHandler}
              errorCopy={(errors && errors['password']) ? errors['password'] : (validFields["password"] && validFields["password"])}
              showError={(errors && errors['password']) || (validFields['password'] && showErrorStatus)}
              clearField={(errors && errors['password']) || validFields['password'] || resetFields}
            />
          </FieldCol>

          <FieldCol cols="12">
            <FieldRow
              type="password"
              placeholder="Confirm Password"
              id="confirm-password"
              labelCopy="Confirm Password"
              onChange={onChangeHandler}
              errorCopy="Password does not match"
              isDisabled={registerData["password"].length === 0}
              clearField={(errors && errors['password']) || resetFields || validFields['password']}
              showError={
                registerData["password"].length > 0 &&
                confirmPassword.length > 0 &&
                registerData["password"] !== confirmPassword
              }
            />
          </FieldCol>
        </LoginSignupCard>
      </div>
    </div>

    </>
  );
};

export default RegisterTemplate;
