import FieldRow from "@/components/molecules/field-row";
import LoginSignupCard from "@/components/organisms/login-signup-card";
import { classNames } from "@/utils/class-names";
import React from "react";
import styles from "./RegisterTemplate.module.scss";
import { useRegisterTemplate } from "./RegisterTemplate";
import { RegisterTemplateProps } from "./RegisterTemplate.types";

const RegisterTemplate: React.FC<RegisterTemplateProps> = ({
  handleSubmit,
  status,
  message,
}) => {
  const {
    handleFormSubmit,
    onChangeHandler,
    showErrorStatus,
    registerData,
    resetFields,
    confirmPassword,
  } = useRegisterTemplate(handleSubmit, status);

  return (
    <div className={`content-wrapper ${styles.wrapper}`}>
      {status !== 0 && message && (
        <div className={classNames(`${styles["status-message-wrapper"]}`)}>
          <p
            className={classNames(
              `${styles["status-message"]} ${
                status === 200 ? styles["is-success"] : ""
              } ${status === 409 ? styles["is-error"] : ""}`
            )}
          >
            {message}
          </p>
        </div>
      )}
      <LoginSignupCard
        title="Welcome to Jobsy"
        secondaryCopy="Already a member?"
        secondaryLinkCopy="Login Now"
        secondaryLink="/login"
        onSubmit={handleFormSubmit}
        ctaCopy="Register"
      >
        <FieldRow
          type="text"
          placeholder="sam"
          id="firstName"
          labelCopy="First Name"
          cols="6"
          onChange={onChangeHandler}
          errorCopy="Please enter your first name"
          showError={registerData["firstName"].length < 1 && showErrorStatus}
          clearField={resetFields}
        />

        <FieldRow
          type="text"
          placeholder="robin"
          id="lastName"
          labelCopy="Last Name"
          cols="6"
          onChange={onChangeHandler}
          errorCopy="Please enter your last name"
          showError={registerData["lastName"].length < 1 && showErrorStatus}
          clearField={resetFields}
        />

        <FieldRow
          type="text"
          placeholder="Frontend Developer"
          id="role"
          labelCopy="Role"
          cols="12"
          onChange={onChangeHandler}
          errorCopy="Please enter your role"
          showError={registerData["role"].length < 1 && showErrorStatus}
          clearField={resetFields}
        />

        <FieldRow
          type="text"
          placeholder="India"
          id="location"
          labelCopy="Location"
          cols="12"
          onChange={onChangeHandler}
          errorCopy="Please enter your location"
          showError={registerData["location"].length < 1 && showErrorStatus}
          clearField={resetFields}
        />

        <FieldRow
          type="email"
          placeholder="sam@gmail.com"
          id="email"
          labelCopy="Email Address"
          cols="12"
          onChange={onChangeHandler}
          errorCopy={
            status === 409
              ? "Please enter a different email address"
              : "Please enter your email address"
          }
          showError={
            (registerData["email"].length < 1 && showErrorStatus) ||
            status === 409
          }
          clearField={resetFields}
        />

        <FieldRow
          type="password"
          placeholder="Password"
          id="password"
          labelCopy="New Password"
          cols="12"
          onChange={onChangeHandler}
          errorCopy="Please enter your password"
          showError={registerData["password"].length < 1 && showErrorStatus}
          clearField={resetFields}
        />

        <FieldRow
          type="password"
          placeholder="Confirm Password"
          id="confirm-password"
          labelCopy="Confirm Password"
          cols="12"
          onChange={onChangeHandler}
          errorCopy="Password does not match"
          isDisabled={registerData["password"].length === 0}
          clearField={resetFields}
          showError={
            registerData["password"].length > 0 &&
            confirmPassword.length > 0 &&
            registerData["password"] !== confirmPassword
          }
        />
      </LoginSignupCard>
    </div>
  );
};

export default RegisterTemplate;
