import { useState } from "react";

export const useFieldRow = (isDisabled?: boolean) => {
    const [ isPasswordHidden, setIsPasswordHidden ] = useState<boolean>(true);
    const [isFocused, setIsFocused] = useState<boolean>(false);

    const togglePasswordVisibility = () => {
        if(!isDisabled){
            setIsPasswordHidden(!isPasswordHidden);
        }
    }

    return {
        isPasswordHidden,
        isFocused,
        togglePasswordVisibility,
        setIsFocused
    }
}