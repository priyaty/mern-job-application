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

export interface User {
    id: string;
    role: 'user' | 'admin'
}

type LoginErrorType = {
    message: string;
    errorType: 'field-type' | 'be-type' | 'local-network-error'
}

interface AuthContextType {
    user: User | null;
    // login: (email: string, password: string) => Promise<void>;
    login: (loginData: GenericObjectType) => Promise<void>;
    logout: () => void;
    resetLoginError: () => void;
    loginErrorStatus: LoginErrorType | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [ user, setUser ] = useState<User | null>(null);
    const [ loginError, setLoginError ] = useState<LoginErrorType | null>(null);
    const router = useRouter();

    useEffect(() => {
        // const token = localStorage.getItem('token');
        // if(token){
        //     const decode = jwtDecode<User>(token);
        //     console.log('useEffect decode', decode);
            
        //     // setUser(decode);
        // }
        // console.log('app mounted')
    }, []);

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

            setUser(responseData.userData);
            

            // localStorage.setItem('tokn', data.token);
            // const decode = jwtDecode<User>(data.token);
            // console.log('login decode', decode);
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
            router.push('/login')
        } catch (error) {
            console.log('something went wrong', error)
        }
    }

    const resetLoginError = () => {
        setLoginError(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, resetLoginError, loginErrorStatus: loginError }}>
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