// this is used to check for authentication and authorization
// this only provides user data (if any)
// provides functionality to login and logout
// this does no protect the routes from access
// it only provides the contexts mentioned
// for protecting the route, use the hoc
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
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
    userProfileData: GenericObjectType | null;
    singleJobData: JobDataProps | null;
    login: (loginData: GenericObjectType) => Promise<void>;
    logout: () => void;
    resetLoginError: () => void;
    handleUserProfileData: (data: GenericObjectType) => void;
    handleUserJobData: (data: JobDataProps) => void;
    handleDeleteUserJobData: () => void;
    loginErrorStatus: LoginErrorType | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [ user, setUser ] = useState<User | null>(null);
    const [ userProfileData, setUserProfileData ] = useState<GenericObjectType | null>(null);
    const [ singleJobData, setSingleJobData ] = useState<GenericObjectType | null>(null);      // This is for the job that was opened to edit / delete
    const [ loginError, setLoginError ] = useState<LoginErrorType | null>(null);
    const router = useRouter();

    // useEffect(() => {
        // const token = localStorage.getItem('token');
        // if(token){
        //     const decode = jwtDecode<User>(token);
        //     console.log('useEffect decode', decode);
            
        //     // setUser(decode);
        // }
        // console.log('app mounted')
    // }, []);

    // const login = async (email: string, password: string) => {
    const login = async (loginData: GenericObjectType) => {

        if (!navigator.onLine) {
            setLoginError({
                message:'Connection Error. Please check your connection.',
                errorType: 'local-network-error'
            })
            return;
        }
        
        try {
            // const { data } = await axios.post('http://localhost:4000/api/v1/user/login', { email, password });
            
            const response = await axios.post(`${baseURL}/api/v1/user/login`, loginData);
            const responseData = response.data;

            setUser(responseData.data.userData);
            setUserProfileData(responseData.data.profileData)
            
            setLoginError(null);
            
            // setUser(decode);
            // take either to home page or profile page for 'user' type user
            // router.push(`/user-profile/${responseData.userData.id}`);
            router.push(`/home`);

        } catch (error: any) {
            // console.log(error);
            
            setLoginError({
                message: error.response ? error.response.data.msg : error.message,
                errorType: error.response ? 'be-type' : 'local-network-error'
            })
        }
    }

    const logout = async () => {

        try {
            const data = await axios.post(`${baseURL}/api/v1/user/logout`, {}, { withCredentials: true });
            setUser(null);
            setUserProfileData(null);
            setSingleJobData(null);
            router.push('/login')
        } catch (error) {
            console.log('something went wrong', error)
        }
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

    return (
        <AuthContext.Provider value={{ user, userProfileData, singleJobData, login, logout, handleUserProfileData, handleUserJobData, handleDeleteUserJobData, resetLoginError, loginErrorStatus: loginError }}>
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