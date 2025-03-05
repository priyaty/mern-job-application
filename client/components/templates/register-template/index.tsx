import FieldRow from '@/components/molecules/field-row';
import LoginSignupCard from '@/components/organisms/login-signup-card';
import { classNames } from '@/utils/class-names';
import React, { useCallback, useEffect, useState } from 'react'
import styles from './RegisterTemplate.module.scss';

export type UserDataTypes = {
  [key: string]: string
}

interface RegisterTemplateProps {
  handleSubmit: (data: UserDataTypes) => void;
  status?: number;
  message?: string;
}

const initData = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  role: "",
  location: ""
}

const RegisterTemplate: React.FC<RegisterTemplateProps> = ({ handleSubmit, status, message }) => {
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
      timer = setTimeout(() => {
        setIsValidData(false);
      }, 1)
    }

  }, [registerData, isValidData]);

  useEffect(() => {
    let timer;

    if(status !== 409){
      setResetFields(true)
      setRegisterData(initData);

      timer = setTimeout(() => {
        setResetFields(false)
      }, 1)
    }
  }, [status])

  return (
    <div className={`content-wrapper ${styles.wrapper}`}>
      {status !== 0 && message && <p className={classNames(`${styles['status-message']} ${status === 200 ? styles['is-success'] : ""} ${status === 409 ? styles['is-error'] : ""}`)}>{message}</p>}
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
          showError={registerData['lastName'].length < 1 && showErrorStatus}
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
          errorCopy={status === 409 ? "Please enter a different email address" : "Please enter your email address"}
          showError={(registerData['email'].length < 1 && showErrorStatus) || status === 409}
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