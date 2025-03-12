import { useEffect, useReducer } from "react";
import { registerTemplateInitialState, registerTemplateReducer } from "./RegisterTemplate.state";
import { GenericObjectType } from "@/types/generic.types";

export const useRegisterTemplate = (handleSubmit: Function, response?: any) => {
const [ state, dispatch ] = useReducer( registerTemplateReducer, registerTemplateInitialState );
const { registerData, confirmPassword, isValidData, showErrorStatus, resetFields, errors } = state;

useEffect(() => {
  if(response.errors){
    const errorStatusList = response.errors;
    const errorStatus: any = {};

    for(let i = 0; i < errorStatusList.length; i++){
      errorStatus[errorStatusList[i].path] = errorStatusList[i].msg
    }

    dispatch({ type: 'set-errors', payload: errorStatus })
    console.log(errorStatus);
  }
}, [response.errors])

  const onChangeHandler = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const inputData = e.target.value;

    if(id === "confirm-password"){
    dispatch({ type: 'set-confirm-password', payload: inputData })
    }else{
      const data: GenericObjectType = {...registerData};
      data[id] = inputData;
    dispatch({ type: 'set-register-data', payload: data })
    }
  };

  const handleFormSubmit = () => {    
    let isError: boolean = false;
    let timer;

    for(const key in registerData){   
      console.log("key", key, registerData[key], registerData[key].trim().length);
         
      if(registerData[key].trim().length === 0){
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

    dispatch({ type: 'set-show-error-status', payload: isError })   

    if(!isError){
      dispatch({ type: 'set-is-valid-data', payload: true })
    }else{
      dispatch({ type: 'set-reset-fields', payload: true });

      clearTimeout(timer);
      timer = setTimeout(() => {
        dispatch({ type: 'set-reset-fields', payload: false });
      }, 10)
    }
  }

  useEffect(() => {
    let timer;

    if(isValidData){
      window.scrollTo(0, 0)
      clearTimeout(timer);
      handleSubmit(registerData);
      timer = setTimeout(() => {
        dispatch({ type: 'set-is-valid-data', payload: false })
      }, 1)
    }

  }, [registerData, isValidData]);


  return {
    handleFormSubmit,
    onChangeHandler,
    registerData,
    showErrorStatus,
    resetFields,
    confirmPassword,
    errors
  };
}