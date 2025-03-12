import { useEffect, useReducer } from "react";
import { loginTemplateInitalState, loginTemplateReducer } from "./LoginTemplate.state";
import { GenericObjectType } from "@/types/generic.types";

// isValidData => if both the fields are not empty.

export const useLoginTemplate = (handleSubmit: Function) => {
    const [ state, dispatch ] = useReducer( loginTemplateReducer,  loginTemplateInitalState );
    const { loginData, showErrorStatus, isValidData } = state;

    const onChangeHandler = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
        const inputData = e.target.value;
        
        const data: GenericObjectType = {...loginData};
        data[id] = inputData;
        dispatch({ type: 'set-login-data', payload: data })
    };

    const handleFormSubmit = () => {
        if(loginData["email"].trim().length !== 0 && loginData["password"].length !== 0 ){
            dispatch({ type: 'set-show-error-status', payload: false });
            dispatch({ type: 'set-is-valid-data', payload: true })
        }else{
            dispatch({ type: 'set-show-error-status', payload: true });
            dispatch({ type: 'set-is-valid-data', payload: false })
        }
    }

    useEffect(() => {
        if(isValidData){
            handleSubmit(loginData);
        }
    }, [isValidData])

    return {
        onChangeHandler,
        handleFormSubmit,
        showErrorStatus
    }
}