import { useEffect, useReducer } from "react";
import { loginTemplateInitalState, loginTemplateReducer } from "./LoginTemplate.state";
import { GenericObjectType } from "@/types/generic.types";
import validator from 'validator';
import { messageWaitTime } from "@/utils/constant";

// isValidData => if both the fields are not empty.

export const useLoginTemplate = (handleSubmit: Function, response: any) => {
    const [ state, dispatch ] = useReducer( loginTemplateReducer, loginTemplateInitalState );
    const { loginData, showErrorStatus, isValidData, loginError } = state;

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value: inputData} = e.target;
        
        const data: GenericObjectType = {...loginData};
        data[name] = inputData;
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

        if(!fieldErrorMessages.fieldErrors.email && !fieldErrorMessages.fieldErrors.password){
            dispatch({ type: 'set-is-valid-data', payload: true });
        }
    }

    useEffect(() => {
        let timer;

        if(isValidData){
            dispatch({ type: 'set-show-error-status', payload: false });
            dispatch({ type: 'set-login-error-message', payload: null })
            handleSubmit(loginData);
            timer = setTimeout(() => {
                dispatch({ type: 'set-is-valid-data', payload: false })
            }, 1)
        }
    }, [isValidData, loginData])

    useEffect(() => {        
        if(response !== null){
            dispatch({ type: 'set-login-error-message', payload: {
                beError: response.message
            } })
            dispatch({ type: 'set-show-error-status', payload: true });

            const timeout = setTimeout(() => {
                dispatch({ type: 'set-login-error-message', payload: null });
                dispatch({ type: 'set-show-error-status', payload: false });
              }, messageWaitTime);
        
              return () => clearTimeout(timeout); // Cleanup the timeout
        }
    }, [response]);

    return {
        onChangeHandler,
        handleFormSubmit,
        showErrorStatus,
        loginError,
        loginData
    }
}