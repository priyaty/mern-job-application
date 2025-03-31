// this is used to check for authentication and authorization
// this only provides user data (if any)
// provides functionality to login and logout
// this does no protect the routes from access
// it only provides the contexts mentioned
// for protecting the route, use the hoc
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useReducer
} from "react";
import { useRouter } from "next/router";
import CryptoJS from 'crypto-js';

import { baseURL, secretKey } from "@/utils/constant";
import { GenericObjectType } from "@/types/generic.types";
import { JobDataProps } from "@/components/templates/job-detail-template";
import { ScreenType } from "@/hook/useScreenType";
import {
  authContextInitialState,
  authContextReducer,
} from "./authContent.state";

export interface User {
  id: string;
  userType: "user" | "admin";
}

export type LoginErrorType = {
  message: string;
  errorType: "field-type" | "be-type" | "local-network-error";
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  userProfileData: GenericObjectType | null;
  singleJobData: JobDataProps | null;
  login: (loginData: GenericObjectType) => Promise<void>;
  logout: () => void;
  resetLoginError: () => void;
  handleUserProfileData: (data: GenericObjectType) => void;
  handleUserJobData: (data: JobDataProps) => void;
  handleDeleteUserJobData: () => void;
  loginErrorStatus: LoginErrorType | null;
  isTokenValid: boolean;
  setTokenValidity: (status: boolean) => void;
  screenType: ScreenType | null;
  handleScreenType: (screenName: ScreenType) => void;
  checkAuth: () => void;
  updateLoading: (state: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(
    authContextReducer,
    authContextInitialState
  );
  const {
    isTokenValid,
    user,
    loading,
    userProfileData,
    singleJobData,
    loginError,
    screenType,
  } = state;

  const router = useRouter();

  const checkConnection = () => {
    if (!navigator.onLine) {
      dispatch({
        type: "set-login-error",
        payload: {
          message: "Connection Error. Please check your connection.",
          errorType: "local-network-error",
        },
      });
      return;
    }
  };

  const updateLoading = (state: boolean) => dispatch({ type: "set-loading", payload: state });

  const handleScreenType = (screenName: ScreenType) =>
    dispatch({ type: "set-screen-type", payload: screenName });

  const login = async (loginData: GenericObjectType) => {
    checkConnection();

    try {
      const encryptedData = CryptoJS.AES.encrypt(JSON.stringify(loginData), secretKey).toString();
      const loginResponse = await fetch(`${baseURL}/api/v1/user/login`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        credentials: "include",        // only for httpOnly cookies
        body: JSON.stringify({ data: encryptedData })
      });

      const loginResponseData = await loginResponse.json();

      if (!loginResponse.ok) {
        dispatch({
          type: "set-login-error",
          payload: {
            message: loginResponseData.msg || "Email or password is invalid",
            errorType: "be-type",
          },
        });
        return;
      }

      if (loginResponseData.accessToken && loginResponseData.refreshToken) {
        localStorage.setItem("accessToken", loginResponseData.accessToken);
        localStorage.setItem("refreshToken", loginResponseData.refreshToken);
      }

      const response = await fetch(`${baseURL}/api/v1/user/user-profile`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          "Authorization": `Bearer ${loginResponseData.accessToken}`,
        },
        credentials: "include",        // only for httpOnly cookies
      });

      const responseData = await response.json();

      if (!responseData.ok) {
        // throw new Error('profile data error');
        dispatch({
          type: "set-login-error",
          payload: {
            message: loginResponseData.msg || "Profile does not exist",
            errorType: "be-type",
          },
        });
      }

      dispatch({
        type: "set-global-user",
        payload: responseData.data.userData,
      });

      dispatch({
        type: "set-user-profile-data",
        payload: responseData.data.profileData,
      });

      dispatch({ type: "set-login-error", payload: null });

      router.push(`/job-listing`);
    } catch (error: any) {
      dispatch({
        type: "set-login-error",
        payload: {
          message: error.response ? error.response.data.msg : error.message,
          errorType: error.response ? "be-type" : "local-network-error",
        },
      });
    }
    //  finally {
    //   updateLoading(false)
    // }
  };

  const logout = async () => {
    checkConnection();

    try {
      await fetch(`${baseURL}/api/v1/user/logout`, {
        method: "POST",
        credentials: "include",        // only for httpOnly cookies
      });
  
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
  
      dispatch({ type: "set-global-user", payload: null });
      dispatch({ type: "set-user-profile-data", payload: null });
      dispatch({ type: "set-single-job-data", payload: null });
      dispatch({ type: "set-is-token-valid", payload: false });
    } catch(error){

    }
  };

  const checkAuth = async () => {
    checkConnection();

    let token = localStorage.getItem("accessToken");
    try {
      const response = await fetch(`${baseURL}/api/v1/user/verify`, {
        method: "POST",
        credentials: "include",        // only for httpOnly cookies
        headers: {
          "Authorization": `Bearer ${token}`,
        }
      });

      if (!response.ok) throw new Error();

      const responseData = await response.json();

      dispatch({ type: "set-global-user", payload: responseData.data.userData });
      dispatch({ type: "set-user-profile-data", payload: responseData.data.profileData });
      dispatch({ type: "set-is-token-valid", payload: true });

    } catch (error) {

      dispatch({ type: "set-global-user", payload: null });
      dispatch({ type: "set-user-profile-data", payload: null });
      dispatch({ type: "set-is-token-valid", payload: false });
      
    }
    // finally {
    //   updateLoading(false)
    // }
  };

  const setTokenValidity = (status: boolean) => {
    dispatch({ type: "set-is-token-valid", payload: status });
  };

  const resetLoginError = () => {
    dispatch({ type: "set-login-error", payload: null });
  };

  const handleUserProfileData = (data: GenericObjectType) => {
    dispatch({ type: "set-user-profile-data", payload: data });
  };

  const handleUserJobData = (data: JobDataProps) => {
    dispatch({ type: "set-single-job-data", payload: data });
  };

  const handleDeleteUserJobData = () => {
    dispatch({ type: "set-single-job-data", payload: null });
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        userProfileData,
        isTokenValid,
        singleJobData,
        login,
        logout,
        handleUserProfileData,
        handleUserJobData,
        handleDeleteUserJobData,
        resetLoginError,
        setTokenValidity,
        screenType,
        handleScreenType,
        checkAuth,
        loginErrorStatus: loginError,
        updateLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
