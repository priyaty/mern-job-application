import { useAuth } from "@/context/authContext";
import { useEffect } from "react";
import jwt from "jsonwebtoken";


// Purpose: Use it on a page that is available for all, but has certain elements that are restricted for certain users.

// export const useTokenValidity = (isTokenValid: boolean) => {
export const useTokenValidity = () => {
  const { setTokenValidity } = useAuth();

  useEffect(() => {    
    const token = localStorage.getItem("accessToken") ? true : false;

    setTokenValidity(token);
  }, []);
};
