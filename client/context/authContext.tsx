// this is used to check for authentication and authorization
// this only provides user data (if any)
// provides functionality to login and logout
// this does no protect the routes from access
// it only provides the contexts mentioned
// for protecting the route, use the hoc
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { baseURL } from '@/utils/constant';
import { GenericObjectType } from '@/types/generic.types';
import { JobDataProps } from '@/components/templates/job-detail-template';

export interface User {
    id: string;
    userType: 'user' | 'admin';
}

type LoginErrorType = {
    message: string;
    errorType: 'field-type' | 'be-type' | 'local-network-error'
}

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
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [ isTokenValid, setIsTokenValid ] = useState<boolean>(false);
    const [ user, setUser ] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [ userProfileData, setUserProfileData ] = useState<GenericObjectType | null>(null);
    const [ singleJobData, setSingleJobData ] = useState<GenericObjectType | null>(null);      // This is for the job that was opened to edit / delete
    const [ loginError, setLoginError ] = useState<LoginErrorType | null>(null);

    const router = useRouter();

    const checkConnection = () => {
        if (!navigator.onLine) {
            setLoginError({
                message:'Connection Error. Please check your connection.',
                errorType: 'local-network-error'
            })
            return;
        }
    }

    const login = async (loginData: GenericObjectType) => {

        checkConnection();
        
        try {
            const loginResponse = await fetch(`${baseURL}/api/v1/user/login`, {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(loginData)
            });

            const loginResponseData = await loginResponse.json();

            if(!loginResponse.ok){
                setLoginError({
                    message: loginResponseData.msg || 'Email or password is invalid',
                    errorType: 'be-type'
                });
                return;
            }

            const response = await fetch(`${baseURL}/api/v1/user/user-profile`, {
                method: 'GET',
                headers: {
                    'Content-type': 'application/json'
                },
                credentials: 'include'
            });
            
            const responseData = await response.json();

            if(!responseData.ok){
                // throw new Error('profile data error');
                setLoginError({
                    message: loginResponseData.msg || 'Profile does not exist',
                    errorType: 'be-type'
                });
            }

            setUser(responseData.data.userData);
            setUserProfileData(responseData.data.profileData);
            
            setLoginError(null);
            
            router.push(`/home`);

        } catch (error: any) {

            // console.log('login error', error)

            setLoginError({
                message: error.response ? error.response.data.msg : error.message,
                errorType: error.response ? 'be-type' : 'local-network-error'
            })
        }
         finally {
            setLoading(false);
         }
    }

    const logout = async () => {

        checkConnection();

        try {
            await fetch(`${baseURL}/api/v1/user/logout`, {
                method: 'POST',
                credentials: 'include'
            })
            setUser(null);
            setUserProfileData(null);
            setSingleJobData(null);
            setIsTokenValid(false);
            // enableLoginRedirect && router.push('/login')
        } catch (error) {
            console.log('something went wrong', error)
        }
    }

    const checkAuth = async () => {
        checkConnection();
        // token verification needs to happen here

        // try {
        //     const response = await fetch(`${baseURL}/api/v1/user/user-profile`, {
        //         method: 'GET',
        //         headers: {
        //             'Content-type': 'application/json'
        //         },
        //         credentials: 'include'
        //     });

        //     // console.log('response', response)
            
        //     if(!response.ok){
        //         throw new Error();
        //     }
             
        //     const responseData = await response.json();

        //     setUser(responseData.data.userData);
        //     setUserProfileData(responseData.data.profileData);
        //     setLoginError(null);
        //     // console.log('singleJobId', singleJobId)
        // } catch (error) {
        //     logout(false);
        //     // console.log('profile error', error);
        // } finally {
        //     setLoading(false);
        // }

        const response = await fetch(`${baseURL}/api/v1/user/verify`, {
            method: 'POST',
            credentials: 'include'
        });

        if(!response.ok) throw new Error();

        const responseData = await response.json();

        setUser(responseData.data.userData);
        setUserProfileData(responseData.data.profileData);
        setIsTokenValid(true);
        setLoading(false);
    }

    const setTokenValidity = (status: boolean) => {
        setIsTokenValid(status)
    }

    const resetLoginError = () => {
        setLoginError(null);
    }

    const handleUserProfileData = (data: GenericObjectType) => {
        setUserProfileData(data)
    }

    const handleUserJobData = (data: JobDataProps) => {
        setSingleJobData(data)
    }

    const handleDeleteUserJobData = () => {
        setSingleJobData(null)
    }

    useEffect(() => {
        checkAuth();
    }, [])

    return (
        <AuthContext.Provider value={{ user, loading, userProfileData, isTokenValid, singleJobData, login, logout, handleUserProfileData, handleUserJobData, handleDeleteUserJobData, resetLoginError, setTokenValidity, loginErrorStatus: loginError }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext);

    if(context === undefined){
        throw new Error('useAuth must be used within an AuthProvider')
    }

    return context;
}