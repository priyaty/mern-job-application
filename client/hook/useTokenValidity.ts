import { useAuth } from "@/context/authContext";
import { useEffect } from "react";

// Purpose: Use it on a page that is available for all, but has certain elements that are restricted for certain users.

export const useTokenValidity = (isTokenValid: boolean) => {

    const { setTokenValidity } = useAuth();
    
      useEffect(() => {
        setTokenValidity(isTokenValid)
      }, [])
}