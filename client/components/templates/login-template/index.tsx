import React from "react";
import FieldRow from "@/components/molecules/field-row";
import LoginSignupCard from "@/components/organisms/login-signup-card";

const LoginTemplate = () => {
  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };

  const handleFormSubmit = () => {
    console.log('submit data');
    
  }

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
        />

        <FieldRow
          type="password"
          placeholder="Enter your Password"
          id="password"
          labelCopy="Password"
          cols="12"
          onChange={onChangeHandler}
        />
      </LoginSignupCard>
    </div>
  );
};

export default LoginTemplate;
