import React from "react";
import FieldRow from "@/components/molecules/field-row";
import LoginSignupCard from "@/components/organisms/login-signup-card";
import { useLoginTemplate } from "./LoginTemplate";
import { GenericObjectType } from "@/types/generic.types";
import { classNames } from "@/utils/class-names";
import styles from './LoginTemplate.module.scss';

interface LoginTemplateProps {
  handleSubmit: (data: GenericObjectType) => void;
  response: any;
}

const LoginTemplate: React.FC<LoginTemplateProps> = ({ handleSubmit, response }) => {
  const { onChangeHandler, handleFormSubmit, showErrorStatus, loginError, loginData } = useLoginTemplate(handleSubmit, response);  
  
  return (
    <div className={`content-wrapper`}>

      {loginError?.beError &&
      <div className={classNames(`${styles["status-message-wrapper"]}`)}>
        <p className={classNames(`${styles['status-message']} ${styles["is-error"]}`)}>
          { loginError.beError }
        </p>
      </div>}

      <LoginSignupCard
        title="Login to Jobsy"
        secondaryCopy="Not registered?"
        secondaryLinkCopy="Register Now!"
        secondaryLink="/register"
        onSubmit={handleFormSubmit}
      >
        <FieldRow
          type="email"
          placeholder="sam@gmail.com"
          id="email"
          labelCopy="Email address"
          cols="12"
          onChange={onChangeHandler}
          showError={(loginError !== null) && showErrorStatus}
          errorCopy={loginError?.fieldErrors ? loginError?.fieldErrors.email : undefined}
        />

        <FieldRow
          type="password"
          placeholder="Enter your Password"
          id="password"
          labelCopy="Password"
          cols="12"
          onChange={onChangeHandler}
          showError={loginError?.beError ? true : ((loginError?.fieldErrors && loginError?.fieldErrors?.password?.length > 0) && showErrorStatus)}
          errorCopy={loginError?.fieldErrors?.password?.length ? loginError?.fieldErrors?.password : undefined}
        />
      </LoginSignupCard>
    </div>
  );
};

export default LoginTemplate;
