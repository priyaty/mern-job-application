import React from "react";
import FieldRow from "@/components/molecules/field-row";
import LoginSignupCard from "@/components/organisms/login-signup-card";
import { useLoginTemplate } from "./LoginTemplate";
import { GenericObjectType } from "@/types/generic.types";
import styles from "./LoginTemplate.module.scss";
import StatusMessage from "@/components/molecules/status-message";
import FieldCol from "@/components/molecules/field-col";

interface LoginTemplateProps {
  handleSubmit: (data: GenericObjectType) => void;
  response: any;
}

const LoginTemplate: React.FC<LoginTemplateProps> = ({
  handleSubmit,
  response,
}) => {
  const { onChangeHandler, handleFormSubmit, showErrorStatus, loginError } =
    useLoginTemplate(handleSubmit, response);

  return (
    <div className={styles.wrapper}>
      <div className={`content-wrapper`}>
        {loginError?.beError && (
          <StatusMessage className={styles["status-message-wrapper"]} isError>
            {loginError?.beError}
          </StatusMessage>
        )}
        <LoginSignupCard
          title="Login to Jobsy"
          secondaryCopy="Not registered?"
          secondaryLinkCopy="Register Now!"
          secondaryLink="/register"
          onSubmit={handleFormSubmit}
        >
          <FieldCol cols="12">
            <FieldRow
              type="email"
              placeholder="sam@gmail.com"
              id="email"
              labelCopy="Email address"
              onChange={onChangeHandler}
              showError={loginError !== null && showErrorStatus}
              errorCopy={
                loginError?.fieldErrors
                  ? loginError?.fieldErrors.email
                  : undefined
              }
            />
          </FieldCol>

          <FieldCol cols="12">
            <FieldRow
              type="password"
              placeholder="Enter your Password"
              id="password"
              labelCopy="Password"
              onChange={onChangeHandler}
              showError={
                loginError?.beError
                  ? true
                  : loginError?.fieldErrors &&
                    loginError?.fieldErrors?.password?.length > 0 &&
                    showErrorStatus
              }
              errorCopy={
                loginError?.fieldErrors?.password?.length
                  ? loginError?.fieldErrors?.password
                  : undefined
              }
            />
          </FieldCol>
        </LoginSignupCard>
      </div>
    </div>
  );
};

export default LoginTemplate;
