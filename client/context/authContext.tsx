// this is used to check for authentication and authorization
// this only provides user data (if any)
// provides functionality to login and logout
// this does no protect the routes from access
// it only provides the contexts mentioned
// for protecting the route, use the hoc
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';

interface User {
    id: string;
    role: 'user' | 'admin'
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [ user, setUser ] = useState<User | null>(null);
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if(token){
            const decode = jwtDecode<User>(token);
            console.log('useEffect decode', decode);
            
            setUser(decode);
        }
    }, []);

    const login = async (email: string, password: string) => {
        try {
            const { data } = await axios.post('/api/auth/login', { email, password });
            localStorage.setItem('tokn', data.token);
            const decode = jwtDecode<User>(data.token);
            console.log('login decode', decode);
            
            setUser(decode);
            router.push('/');       // take either to home page or profile page for 'user' type user
        } catch (error) {
            console.error(error)
        }
    }

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        router.push('/login')
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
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