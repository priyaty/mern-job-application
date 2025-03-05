import FieldRow from '@/components/molecules/field-row';
import LoginSignupCard from '@/components/organisms/login-signup-card';
import React, { useState } from 'react'

type UserDataTypes = {
  [key: string]: string
}

const RegisterTemplate = () => {
  const [ registerData, setRegisterData ] = useState<UserDataTypes>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "",
    location: ""
  });
  const [ confirmPassword, setConfirmPassword ] = useState<string>("");
  const [ showErrorStatus, setShowErrorStatus ] = useState<boolean>(false);

  const onChangeHandler = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const inputData = e.target.value;

    if(id === "confirm-password"){
      setConfirmPassword(inputData)
    }

    const data: UserDataTypes = {...registerData};
    data[id] = inputData;
    setRegisterData(data);
  };

  const handleFormSubmit = () => {
    let isError: boolean = false;

    for(const key in registerData){      
      if(registerData[key].length === 0){
        isError = isError || true;        
        break;
      }else{
        isError = isError || false;
      }

      if(registerData["password"].length > 0 && confirmPassword.length > 0){
        if(confirmPassword === registerData["password"]){
          isError = isError || false;
        }else{
          isError = isError || true;
        }
      }else {
        isError = isError || true;
      }
    }

    setShowErrorStatus(isError);
  }

  return (
    <div className={`content-wrapper`}>
      <LoginSignupCard
        title="Welcome to Jobsy"
        secondaryCopy="Already a member?"
        secondaryLinkCopy="Login Now"
        secondaryLink="/login"
        onSubmit={handleFormSubmit}
        ctaCopy='Register'
      >
        <FieldRow
          type="text"
          placeholder="sam"
          id="firstName"
          labelCopy="First Name"
          cols="6"
          onChange={onChangeHandler}
          errorCopy="Please enter your first name"
          showError={registerData['firstName'].length < 1 && showErrorStatus}
        />
       
        <FieldRow
          type="text"
          placeholder="robin"
          id="lastName"
          labelCopy="Last Name"
          cols="6"
          onChange={onChangeHandler}
          errorCopy="Please enter your last name"
          showError={registerData['lastName'].length < 1 && showErrorStatus}
        />

        <FieldRow
          type="text"
          placeholder="Frontend Developer"
          id="role"
          labelCopy="Role"
          cols="12"
          onChange={onChangeHandler}
          errorCopy="Please enter your role"
          showError={registerData['role'].length < 1 && showErrorStatus}
        />

        <FieldRow
          type="text"
          placeholder="India"
          id="location"
          labelCopy="Location"
          cols="12"
          onChange={onChangeHandler}
          errorCopy="Please enter your location"
          showError={registerData['location'].length < 1 && showErrorStatus}
        />
       
        <FieldRow
          type="email"
          placeholder="sam@gmail.com"
          id="email"
          labelCopy="Email Address"
          cols="12"
          onChange={onChangeHandler}
          errorCopy="Please enter your email address"
          showError={registerData['email'].length < 1 && showErrorStatus}
        />
       
        <FieldRow
          type="password"
          placeholder="Password"
          id="password"
          labelCopy="New Password"
          cols="12"
          onChange={onChangeHandler}
          errorCopy="Please enter your password"
          showError={registerData['password'].length < 1 && showErrorStatus}
        />
       
        <FieldRow
          type="password"
          placeholder="Confirm Password"
          id="confirm-password"
          labelCopy="Confirm Password"
          cols="12"
          onChange={onChangeHandler}
          errorCopy="Password does not match"
          isDisabled={registerData['password'].length === 0}
          // showError
        />
      </LoginSignupCard>
    </div>
  )
}

export default RegisterTemplate;