import FieldRow from '@/components/molecules/field-row';
import LoginSignupCard from '@/components/organisms/login-signup-card';
import React, { useEffect, useState } from 'react'

export type UserDataTypes = {
  [key: string]: string
}

interface RegisterTemplateProps {
  handleSubmit: (data: UserDataTypes) => void;
}

const initData = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  role: "",
  location: ""
}

const RegisterTemplate: React.FC<RegisterTemplateProps> = ({ handleSubmit }) => {
  const [ registerData, setRegisterData ] = useState<UserDataTypes>(initData);
  const [ confirmPassword, setConfirmPassword ] = useState<string>("");
  const [ showErrorStatus, setShowErrorStatus ] = useState<boolean>(false);
  const [ isValidData, setIsValidData ] = useState<boolean>(false);
  const [ resetFields, setResetFields ] = useState<boolean>(false);

  const onChangeHandler = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const inputData = e.target.value;

    if(id === "confirm-password"){
      setConfirmPassword(inputData)
    }else{
      const data: UserDataTypes = {...registerData};
      data[id] = inputData;
      setRegisterData(data);
    }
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

    if(!isError){
      setIsValidData(true);
    }
  }

  useEffect(() => {
    let timer;

    if(isValidData){
      clearTimeout(timer);
      handleSubmit(registerData);
      setResetFields(true)
      timer = setTimeout(() => {
        setIsValidData(false);
        setRegisterData(initData);
        setResetFields(false)
      }, 1)
    }
  }, [registerData, isValidData])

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
          clearField={isValidData}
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
          clearField={isValidData}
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
          showError={registerData['location'].length < 1 && showErrorStatus}
          clearField={resetFields}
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
          showError={registerData['password'].length < 1 && showErrorStatus}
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
          isDisabled={registerData['password'].length === 0}
          clearField={resetFields}
          showError={registerData['password'].length > 0 && confirmPassword.length > 0 && registerData['password'] !== confirmPassword}
        />
      </LoginSignupCard>
    </div>
  )
}

export default RegisterTemplate;