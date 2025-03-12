import { useEffect, useReducer } from "react";
import { registerTemplateInitialState, registerTemplateReducer } from "./RegisterTemplate.state";
import { GenericObjectType } from "@/types/generic.types";
import validator from 'validator';

export const useRegisterTemplate = (handleSubmit: Function, response?: any) => {
const [ state, dispatch ] = useReducer( registerTemplateReducer, registerTemplateInitialState );
const { registerData, confirmPassword, isValidData, showErrorStatus, resetFields, errors, validFields } = state;

useEffect(() => {
  if(response.errors){
    const errorStatusList = response.errors;
    const errorStatus: any = {};

    for(let i = 0; i < errorStatusList.length; i++){
      errorStatus[errorStatusList[i].path] = errorStatusList[i].msg
    }

    dispatch({ type: 'set-errors', payload: errorStatus })
  }
}, [response.errors])

  const onChangeHandler = ( e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {name, value: inputData} = e.target;

    if(name === "confirm-password"){
      dispatch({ type: 'set-confirm-password', payload: inputData })
    }else{
      const data: GenericObjectType = {...registerData};
      data[name] = inputData;
      dispatch({ type: 'set-register-data', payload: data })
    }
  };

  const handleFormSubmit = () => {
    let isError: boolean = false;
    const validFieldsObject: GenericObjectType = {};
    const data: GenericObjectType = {...registerData};

    for(const key in registerData){            
      if(registerData[key].trim().length === 0){
        isError = isError || true;
        validFieldsObject[key] = "This is required";
        
        data[key] = "";

      }else{

        if(key === "email"){
          if(!validator.isEmail(registerData["email"])){
            isError = isError || true;
            validFieldsObject[key] = "Please enter a valid email address";
            data[key] = "";
          }else{
            isError = isError || false;
            validFieldsObject[key] = "";
          }
        } else if(key !== "password"){
          if(validator.isEmpty(registerData[key]) && !validator.isNumeric(registerData[key])){
            isError = isError || true;
            validFieldsObject[key] = "Please enter a valid value";
            data[key] = "";
          }else{
            isError = isError || false;
          }
       }else {
        if(registerData["password"].length < 8){
          isError = isError || true;
          validFieldsObject[key] = "Password should be at least 8 characters long";
          data[key] = "";
          dispatch({ type: 'set-confirm-password', payload: "" })
        }
       }
      }
    }

    dispatch({ type: 'set-register-data', payload: data })
    dispatch({ type: 'set-valid-fields', payload: validFieldsObject })

    if(registerData["password"].length > 0 && confirmPassword.length > 0){
      if(confirmPassword === registerData["password"]){
        isError = isError || false;
      }else{
        isError = isError || true;
      }
    }else {
      isError = isError || true;
    }    

    dispatch({ type: 'set-show-error-status', payload: isError })   

    if(!isError){
      dispatch({ type: 'set-is-valid-data', payload: true })
    }
  }

  useEffect(() => {
    let timer;

    if(isValidData){
      // window.scrollTo(0, 0)
      // clearTimeout(timer);
      handleSubmit(registerData);
      // dispatch({ type: 'set-reset-fields', payload: true });

      // timer = setTimeout(() => {
      //   dispatch({ type: 'set-reset-fields', payload: false });
      //   dispatch({ type: 'set-is-valid-data', payload: false })
      //   dispatch({ type: 'set-valid-fields', payload: {} })
      // }, 1)
    }

  }, [registerData, isValidData]);


  return {
    handleFormSubmit,
    onChangeHandler,
    registerData,
    showErrorStatus,
    resetFields,
    confirmPassword,
    errors,
    validFields
  };
}