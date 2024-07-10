import { useState } from "react";

export const useFieldRow = () => {
    const [ isPasswordHidden, setIsPasswordHidden ] = useState<boolean>(true);
    const [isFocused, setIsFocused] = useState<boolean>(false);

    const togglePasswordVisibility = () => {
        setIsPasswordHidden(!isPasswordHidden);
    }

    return {
        isPasswordHidden,
        isFocused,
        togglePasswordVisibility,
        setIsFocused
    }
}