import { useEffect, useState } from "react";
import { UserDataTypes } from "./RegisterTemplate.types";

const initData = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "",
    location: ""
  }

export const useRegisterTemplate = (handleSubmit: Function, status?: number) => {
  const [registerData, setRegisterData] = useState<UserDataTypes>(initData);
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showErrorStatus, setShowErrorStatus] = useState<boolean>(false);
  const [isValidData, setIsValidData] = useState<boolean>(false);
  const [resetFields, setResetFields] = useState<boolean>(false);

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

  return {
    handleFormSubmit,
    onChangeHandler,
    registerData,
    showErrorStatus,
    resetFields,
    confirmPassword
  };
}