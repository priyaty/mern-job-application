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
    errors
  } = useRegisterTemplate(handleSubmit, response);

  // const [ errors, setErrors ] = useState<any>({})


  // useEffect(() => {
  //   let timer;

  //   if(status !== 409){
  //   dispatch({ type: 'set-reset-fields', payload: true });
  //   dispatch({ type: 'set-register-data', payload: initData })

  //   clearTimeout(timer);
  //   timer = setTimeout(() => {
  //     dispatch({ type: 'set-reset-fields', payload: false })
  //   }, 1)
  //   }
  // }, [status])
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
          errorCopy={(errors && errors['firstName']) ? errors['firstName'] : "Please enter your first name"}
          showError={(errors && errors['firstName']) || (registerData["firstName"].trim().length < 1 && showErrorStatus)}
          clearField={(errors && errors['firstName']) || resetFields}
        />

        <FieldRow
          type="text"
          placeholder="robin"
          id="lastName"
          labelCopy="Last Name"
          cols="6"
          onChange={onChangeHandler}
          errorCopy="Please enter your last name"
          showError={(errors && errors['lastName']) || (registerData["lastName"].trim().length < 1 && showErrorStatus)}
          clearField={(errors && errors['lastName']) || resetFields}
        />

        <FieldRow
          type="text"
          placeholder="Frontend Developer"
          id="role"
          labelCopy="Role"
          cols="12"
          onChange={onChangeHandler}
          errorCopy="Please enter your role"
          showError={(errors && errors['role']) || (registerData["role"].trim().length < 1 && showErrorStatus)}
          clearField={(errors && errors['role']) || resetFields}
        />

        <FieldRow
          type="text"
          placeholder="India"
          id="location"
          labelCopy="Location"
          cols="12"
          onChange={onChangeHandler}
          errorCopy={(errors && errors['location']) ? errors['location'] : "Please enter your location"}
          showError={(registerData["location"].trim().length < 1 && showErrorStatus) || (errors && errors['location'])}
          clearField={(errors && errors['location']) || resetFields}
        />

        <FieldRow
          type="email"
          placeholder="sam@gmail.com"
          id="email"
          labelCopy="Email Address"
          cols="12"
          onChange={onChangeHandler}
          errorCopy={(errors && errors['email']) ? errors['email'] : "Please enter your email address"}
          showError={(registerData["email"].trim().length < 1 && showErrorStatus) || (errors && errors['email'])}
          clearField={(errors && errors['email']) || resetFields}
        />

        <FieldRow
          type="password"
          placeholder="Password"
          id="password"
          labelCopy="New Password"
          cols="12"
          onChange={onChangeHandler}
          errorCopy={(errors && errors['password']) ? errors['password'] : "Please enter your password"}
          showError={(errors && errors['password']) || (registerData["password"].length < 9 && showErrorStatus)}
          clearField={(errors && errors['password']) || resetFields}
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
