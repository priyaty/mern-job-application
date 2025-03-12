import FieldRow from "@/components/molecules/field-row";
import LoginSignupCard from "@/components/organisms/login-signup-card";
import React from "react";
import styles from "./RegisterTemplate.module.scss";
import { useRegisterTemplate } from "./RegisterTemplate";
import { RegisterTemplateProps } from "./RegisterTemplate.types";
import { classNames } from "@/utils/class-names";

const errorCodeList = [ 400, 401, 405, 409 ];

const RegisterTemplate: React.FC<RegisterTemplateProps> = ({
  handleSubmit,
  response
}) => {
  const {
    handleFormSubmit,
    onChangeHandler,
    showErrorStatus,
    registerData,
    resetFields,
    confirmPassword,
    errors,
    validFields
  } = useRegisterTemplate(handleSubmit, response);

  const { status, message } = response;  

  return (
    <div className={`content-wrapper ${styles.wrapper}`}>
      {status && (
        <div className={classNames(`${styles["status-message-wrapper"]}`)}>
          <p
            className={classNames(
              `${styles["status-message"]} ${
                status === 200 ? styles["is-success"] : ""
              } ${errors ? styles["is-error"] : ""}`
            )}
          >
            {message && message}
            {/* {errorCodeList.includes(status) && !message && "Validation Error. Please check the fields."} */}
            {errors && !message && "Validation Error. Please check the fields."}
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
          errorCopy={(errors && errors['firstName']) ? errors['firstName'] : (validFields['firstName'] && validFields['firstName'])}
          showError={(errors && errors['firstName']) || (validFields['firstName'] && showErrorStatus)}
          clearField={(errors && errors['firstName']) || validFields['firstName'] || resetFields}
        />

        <FieldRow
          type="text"
          placeholder="robin"
          id="lastName"
          labelCopy="Last Name"
          cols="6"
          onChange={onChangeHandler}
          errorCopy={(errors && errors['lastName']) ? errors['lastName'] : (validFields['lastName'] && validFields['lastName'])}
          showError={(errors && errors['lastName']) || (validFields['lastName']  && showErrorStatus)}
          clearField={(errors && errors['lastName']) || validFields['lastName']  || resetFields}
        />

        <FieldRow
          type="text"
          placeholder="Frontend Developer"
          id="role"
          labelCopy="Role"
          cols="12"
          onChange={onChangeHandler}
          errorCopy={(errors && errors['role']) ? errors['role'] : (validFields['role'] && validFields['role'])}
          showError={(errors && errors['role']) || (validFields['role'] && showErrorStatus)}
          clearField={(errors && errors['role']) || validFields["role"] || resetFields}
        />

        <FieldRow
          type="text"
          placeholder="India"
          id="location"
          labelCopy="Location"
          cols="12"
          onChange={onChangeHandler}
          errorCopy={(errors && errors['location']) ? errors['location'] : (validFields['location'] && validFields['location'])}
          showError={(validFields['location'] && showErrorStatus) || (errors && errors['location'])}
          clearField={(errors && errors['location']) || validFields['location'] || resetFields}
        />

        <FieldRow
          type="email"
          placeholder="sam@gmail.com"
          id="email"
          labelCopy="Email Address"
          cols="12"
          onChange={onChangeHandler}
          errorCopy={(errors && errors['email']) ? errors['email'] : (validFields["email"] && validFields["email"])}
          showError={(validFields['email'] && showErrorStatus) || (errors && errors['email'])}
          clearField={(errors && errors['email']) || validFields['email'] || resetFields}
        />

        <FieldRow
          type="password"
          placeholder="Password"
          id="password"
          labelCopy="New Password"
          cols="12"
          onChange={onChangeHandler}
          errorCopy={(errors && errors['password']) ? errors['password'] : (validFields["password"] && validFields["password"])}
          showError={(errors && errors['password']) || (validFields['password'] && showErrorStatus)}
          clearField={(errors && errors['password']) || validFields['password'] || resetFields}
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
          clearField={(errors && errors['password']) || resetFields}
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
