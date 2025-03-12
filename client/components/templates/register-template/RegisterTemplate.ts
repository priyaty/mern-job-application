import { useEffect, useReducer } from "react";
import { UserDataTypes } from "./RegisterTemplate.types";
import { initData, registerTemplateInitialState, registerTemplateReducer } from "./RegisterTemplate.state";

export const useRegisterTemplate = (handleSubmit: Function, status?: number) => {
const [ state, dispatch ] = useReducer( registerTemplateReducer, registerTemplateInitialState );
const { registerData, confirmPassword, isValidData, showErrorStatus, resetFields } = state;

  const onChangeHandler = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const inputData = e.target.value;

    if(id === "confirm-password"){
    dispatch({ type: 'set-confirm-password', payload: inputData })
    }else{
      const data: UserDataTypes = {...registerData};
      data[id] = inputData;
    dispatch({ type: 'set-register-data', payload: data })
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

    dispatch({ type: 'set-show-error-status', payload: isError })   

    if(!isError){
    dispatch({ type: 'set-is-valid-data', payload: true })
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

  useEffect(() => {
    let timer;

    if(status !== 409){
    dispatch({ type: 'set-reset-fields', payload: true });
    dispatch({ type: 'set-register-data', payload: initData })

      timer = setTimeout(() => {
        dispatch({ type: 'set-reset-fields', payload: false })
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