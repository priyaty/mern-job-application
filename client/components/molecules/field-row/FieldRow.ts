import { useEffect, useState } from "react";

export const useFieldRow = (inputFieldRef?: React.RefObject<HTMLInputElement>, textareaFieldRef?: React.RefObject<HTMLTextAreaElement>, clearField?: boolean, isDisabled?: boolean) => {
    const [ isPasswordHidden, setIsPasswordHidden ] = useState<boolean>(true);
    const [isFocused, setIsFocused] = useState<boolean>(false);

    const togglePasswordVisibility = () => {
        if(!isDisabled){
            setIsPasswordHidden(!isPasswordHidden);
        }
    }

    useEffect(() => {
        if(clearField){
            if(inputFieldRef){
                if(inputFieldRef.current){
                    inputFieldRef.current.value = "";
                }
            }else if(textareaFieldRef){
                if(textareaFieldRef.current){
                    textareaFieldRef.current.value = "";
                }
            }
        }
    }, [clearField])

    return {
        isPasswordHidden,
        isFocused,
        togglePasswordVisibility,
        setIsFocused
    }
}