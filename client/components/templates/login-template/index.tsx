import React from "react";
import FieldRow from "@/components/molecules/field-row";
import LoginSignupCard from "@/components/organisms/login-signup-card";
import { useLoginTemplate } from "./LoginTemplate";
import { GenericObjectType } from "@/types/generic.types";

interface LoginTemplateProps {
  handleSubmit: (data: GenericObjectType) => void;
}

const LoginTemplate: React.FC<LoginTemplateProps> = ({ handleSubmit }) => {
  const { onChangeHandler, handleFormSubmit, showErrorStatus } = useLoginTemplate(handleSubmit);

  return (
    <div className={`content-wrapper`}>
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
          showError={showErrorStatus}
        />

        <FieldRow
          type="password"
          placeholder="Enter your Password"
          id="password"
          labelCopy="Password"
          cols="12"
          onChange={onChangeHandler}
          showError={showErrorStatus}
        />
      </LoginSignupCard>
    </div>
  );
};

export default LoginTemplate;
