import { useEffect, useReducer } from "react";
import { loginTemplateInitalState, loginTemplateReducer } from "./LoginTemplate.state";
import { GenericObjectType } from "@/types/generic.types";
import validator from 'validator';

// isValidData => if both the fields are not empty.

export const useLoginTemplate = (handleSubmit: Function, response: any) => {
    const [ state, dispatch ] = useReducer( loginTemplateReducer, loginTemplateInitalState );
    const { loginData, showErrorStatus, isValidData, loginError } = state;

    const onChangeHandler = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
        const inputData = e.target.value;
        
        const data: GenericObjectType = {...loginData};
        data[id] = inputData;
        dispatch({ type: 'set-login-data', payload: data })
    };

    const handleFormSubmit = () => {
        const fieldErrorMessages: any = { ...loginError, fieldErrors: {} };

        for(const key in loginData){
            if(loginData[key].length === 0){
                fieldErrorMessages.fieldErrors[key] = "This field is required"
            }else {
                if(key === "email"){
                    if(!validator.isEmail(loginData["email"])){
                        fieldErrorMessages.fieldErrors["email"] = "Please enter a valid Email address"
                    }
                }
            }
        }

        dispatch({ type: 'set-show-error-status', payload: true });
        dispatch({ type: 'set-login-error-message', payload: fieldErrorMessages })

        if(fieldErrorMessages.fieldErrors.email || fieldErrorMessages.fieldErrors.password){
            console.log("frontend errors");
        }else {
            console.log("no frontend errors and data is valid, send for be validation");
            dispatch({ type: 'set-is-valid-data', payload: true })
        }
    }

    useEffect(() => {
        if(isValidData){
            handleSubmit(loginData);
        }
    }, [isValidData])

    useEffect(() => {        
        if(response !== null){
            dispatch({ type: 'set-login-error-message', payload: {
                beError: response.message
            } })
            dispatch({ type: 'set-show-error-status', payload: true });
        }
    }, [response])

    return {
        onChangeHandler,
        handleFormSubmit,
        showErrorStatus,
        loginError,
        loginData
    }
}